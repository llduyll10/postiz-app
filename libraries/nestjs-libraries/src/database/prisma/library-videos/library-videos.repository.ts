import { PrismaRepository } from '@gitroom/nestjs-libraries/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { LibraryVideoDto } from '@gitroom/nestjs-libraries/dtos/library-videos/library-video.dto';

@Injectable()
export class LibraryVideosRepository {
  constructor(
    private _libraryVideo: PrismaRepository<'libraryVideo'>,
    private _post: PrismaRepository<'post'>
  ) {}

  getVideos(orgId: string) {
    return this._libraryVideo.model.libraryVideo.findMany({
      where: {
        organizationId: orgId,
        deletedAt: null,
      },
      select: {
        id: true,
        mediaId: true,
        title: true,
        style: true,
        path: true,
        fileName: true,
        originalSizeKb: true,
        sizeKb: true,
        duration: true,
        width: true,
        height: true,
        status: true,
        error: true,
        storageClass: true,
        archivedAt: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  getVideo(orgId: string, id: string) {
    return this._libraryVideo.model.libraryVideo.findFirst({
      where: {
        id,
        organizationId: orgId,
        deletedAt: null,
      },
      select: {
        id: true,
        mediaId: true,
        path: true,
        status: true,
      },
    });
  }

  // posts that carry one of the stored files, the image column is a JSON list
  getPostsOfFiles(orgId: string, fileNames: string[]) {
    return this._post.model.post.findMany({
      where: {
        organizationId: orgId,
        deletedAt: null,
        OR: fileNames.map((fileName) => ({
          image: {
            contains: fileName,
          },
        })),
      },
      select: {
        id: true,
        integrationId: true,
        state: true,
        publishDate: true,
        releaseURL: true,
        image: true,
      },
    });
  }

  createVideo(
    orgId: string,
    body: LibraryVideoDto,
    originalSizeKb: number
  ) {
    return this._libraryVideo.model.libraryVideo.create({
      data: {
        organizationId: orgId,
        title: body.title,
        style: body.style || null,
        originalSizeKb,
      },
      select: {
        id: true,
      },
    });
  }

  updateVideo(orgId: string, id: string, body: LibraryVideoDto) {
    return this._libraryVideo.model.libraryVideo.update({
      where: {
        id,
        organizationId: orgId,
      },
      data: {
        title: body.title,
        style: body.style || null,
      },
      select: {
        id: true,
      },
    });
  }

  setReady(
    id: string,
    data: {
      mediaId: string;
      path: string;
      fileName: string;
      sizeKb: number;
      duration: number;
      width: number;
      height: number;
    }
  ) {
    return this._libraryVideo.model.libraryVideo.update({
      where: {
        id,
      },
      data: {
        ...data,
        status: 'ready',
        error: null,
      },
      select: {
        id: true,
      },
    });
  }

  setFailed(id: string, error: string) {
    return this._libraryVideo.model.libraryVideo.update({
      where: {
        id,
      },
      data: {
        status: 'failed',
        error: error.slice(0, 500),
      },
      select: {
        id: true,
      },
    });
  }

  setArchived(id: string) {
    return this._libraryVideo.model.libraryVideo.update({
      where: {
        id,
      },
      data: {
        storageClass: 'archive',
        archivedAt: new Date(),
      },
      select: {
        id: true,
      },
    });
  }

  deleteVideo(orgId: string, id: string) {
    return this._libraryVideo.model.libraryVideo.update({
      where: {
        id,
        organizationId: orgId,
      },
      data: {
        deletedAt: new Date(),
      },
      select: {
        id: true,
      },
    });
  }
}
