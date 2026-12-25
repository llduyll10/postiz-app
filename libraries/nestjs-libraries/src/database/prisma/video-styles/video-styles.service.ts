import { Injectable } from '@nestjs/common';
import { VideoStylesRepository } from '@gitroom/nestjs-libraries/database/prisma/video-styles/video-styles.repository';
import {
  VideoStyleDto,
  VideoStyleUsageDto,
} from '@gitroom/nestjs-libraries/dtos/video-styles/video-styles.dto';

@Injectable()
export class VideoStylesService {
  constructor(private _videoStylesRepository: VideoStylesRepository) {}

  async getStyles(orgId: string) {
    const [custom, usage] = await Promise.all([
      this._videoStylesRepository.getStyles(orgId),
      this._videoStylesRepository.getUsage(orgId),
    ]);

    return { custom, usage };
  }

  saveStyle(orgId: string, body: VideoStyleDto) {
    return this._videoStylesRepository.saveStyle(orgId, body);
  }

  deleteStyle(orgId: string, id: string) {
    return this._videoStylesRepository.deleteStyle(orgId, id);
  }

  setUsage(orgId: string, body: VideoStyleUsageDto) {
    return this._videoStylesRepository.setUsage(orgId, body);
  }
}
