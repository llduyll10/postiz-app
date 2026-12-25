import { BadRequestException, Injectable } from '@nestjs/common';
import { execFile } from 'child_process';
import { createReadStream } from 'fs';
import { stat, unlink } from 'fs/promises';
import { promisify } from 'util';
import { LibraryVideosRepository } from '@gitroom/nestjs-libraries/database/prisma/library-videos/library-videos.repository';
import { LibraryVideoDto } from '@gitroom/nestjs-libraries/dtos/library-videos/library-video.dto';
import { MediaService } from '@gitroom/nestjs-libraries/database/prisma/media/media.service';
import { UploadFactory } from '@gitroom/nestjs-libraries/upload/upload.factory';

const run = promisify(execFile);

// one encode at a time, the server that runs this is small
let queue: Promise<void> = Promise.resolve();

@Injectable()
export class LibraryVideosService {
  private storage = UploadFactory.createStorage();
  // ids being moved to the archive class right now
  private archiving = new Set<string>();

  constructor(
    private _libraryVideosRepository: LibraryVideosRepository,
    private _mediaService: MediaService
  ) {}

  async getVideos(orgId: string) {
    const videos = await this._libraryVideosRepository.getVideos(orgId);
    const fileNames = videos.flatMap((p) => (p.fileName ? [p.fileName] : []));
    const posts = fileNames.length
      ? await this._libraryVideosRepository.getPostsOfFiles(orgId, fileNames)
      : [];

    const list = videos.map((video) => ({
      ...video,
      posts: posts
        .filter((p) => !!video.fileName && p.image?.includes(video.fileName))
        .map((p) => ({
          id: p.id,
          integrationId: p.integrationId,
          state: p.state,
          publishDate: p.publishDate,
          releaseURL: p.releaseURL,
        })),
    }));

    this.archivePosted(list);

    return {
      videos: list,
      archive: this.archiveEnabled(),
    };
  }

  async createVideo(
    orgId: string,
    body: LibraryVideoDto,
    file: Express.Multer.File
  ) {
    const { id } = await this._libraryVideosRepository.createVideo(
      orgId,
      body,
      Math.round(file.size / 1024)
    );

    queue = queue.then(() => this.processVideo(orgId, id, file.path));

    return { id };
  }

  updateVideo(orgId: string, id: string, body: LibraryVideoDto) {
    return this._libraryVideosRepository.updateVideo(orgId, id, body);
  }

  async deleteVideo(orgId: string, id: string) {
    const video = await this._libraryVideosRepository.getVideo(orgId, id);
    if (!video) {
      throw new BadRequestException('Video not found');
    }
    if (video.status === 'processing') {
      throw new BadRequestException('Video is still processing');
    }

    if (video.path) {
      await this.storage.removeFile(video.path).catch(() => {});
    }
    if (video.mediaId) {
      await this._mediaService.deleteMedia(orgId, video.mediaId);
    }

    return this._libraryVideosRepository.deleteVideo(orgId, id);
  }

  private archiveEnabled() {
    return !!this.storage.archiveFile && process.env.VIDEO_ARCHIVE !== 'off';
  }

  // A video whose posts all went out is rarely read again: move it to the
  // cheaper storage class. Runs after the list is answered.
  private archivePosted(
    videos: {
      id: string;
      path: string | null;
      status: string;
      storageClass: string;
      posts: { state: string }[];
    }[]
  ) {
    if (!this.archiveEnabled()) {
      return;
    }

    for (const video of videos) {
      const posted = video.posts.some((p) => p.state === 'PUBLISHED');
      const waiting = video.posts.some(
        (p) => p.state === 'QUEUE' || p.state === 'DRAFT'
      );
      if (
        video.status !== 'ready' ||
        video.storageClass !== 'standard' ||
        !video.path ||
        !posted ||
        waiting ||
        this.archiving.has(video.id)
      ) {
        continue;
      }

      this.archiving.add(video.id);
      this.storage.archiveFile!(video.path)
        .then(() => this._libraryVideosRepository.setArchived(video.id))
        .catch((err) =>
          console.error('Could not archive library video', video.id, err)
        )
        .finally(() => this.archiving.delete(video.id));
    }
  }

  private async processVideo(orgId: string, id: string, input: string) {
    const output = `${input}.small.mp4`;
    try {
      const info = await this.probe(input);
      const compressed = info ? await this.compress(input, output) : false;
      const inputSize = (await stat(input)).size;
      const outputSize = compressed ? (await stat(output)).size : 0;
      // an already small file can come out larger, keep the original then
      const useOutput = compressed && outputSize < inputSize;
      const final = useOutput ? output : input;

      const uploaded = await this.storage.uploadStream(
        createReadStream(final),
        'video/mp4',
        'mp4'
      );
      const media = await this._mediaService.saveFile(
        orgId,
        uploaded.filename,
        uploaded.path,
        uploaded.originalname
      );

      await this._libraryVideosRepository.setReady(id, {
        mediaId: media.id,
        path: uploaded.path,
        fileName: uploaded.filename,
        sizeKb: Math.round((useOutput ? outputSize : inputSize) / 1024),
        duration: info?.duration || 0,
        width: info?.width || 0,
        height: info?.height || 0,
      });
    } catch (err) {
      console.error('Could not process library video', id, err);
      await this._libraryVideosRepository
        .setFailed(id, err instanceof Error ? err.message : String(err))
        .catch(() => {});
    } finally {
      await unlink(input).catch(() => {});
      await unlink(output).catch(() => {});
    }
  }

  // null when ffprobe is not installed, the file is then stored as it came
  private async probe(input: string) {
    let stdout: string;
    try {
      ({ stdout } = await run('ffprobe', [
        '-v',
        'error',
        '-select_streams',
        'v:0',
        '-show_entries',
        'stream=width,height:format=duration',
        '-of',
        'json',
        input,
      ]));
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
        return null;
      }
      throw new Error('The file is not a readable video');
    }

    const data = JSON.parse(stdout);
    const stream = data?.streams?.[0];
    if (!stream?.width) {
      throw new Error('The file has no video track');
    }

    return {
      width: +stream.width,
      height: +stream.height,
      duration: Math.round(+data?.format?.duration || 0),
    };
  }

  // H.264 + AAC in an mp4 every channel accepts, long side capped at 1920
  private async compress(input: string, output: string) {
    try {
      await run(
        'ffmpeg',
        [
          '-y',
          '-i',
          input,
          '-vf',
          "scale=w='if(gt(iw,ih),min(1920,iw),-2)':h='if(gt(iw,ih),-2,min(1920,ih))'",
          '-c:v',
          'libx264',
          '-preset',
          process.env.VIDEO_COMPRESS_PRESET || 'veryfast',
          '-crf',
          process.env.VIDEO_COMPRESS_CRF || '24',
          '-pix_fmt',
          'yuv420p',
          '-c:a',
          'aac',
          '-b:a',
          '128k',
          '-movflags',
          '+faststart',
          '-threads',
          '2',
          output,
        ],
        { maxBuffer: 64 * 1024 * 1024 }
      );
      return true;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
        return false;
      }
      throw new Error('Could not compress the video');
    }
  }
}
