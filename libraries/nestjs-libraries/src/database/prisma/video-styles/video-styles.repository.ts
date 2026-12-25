import { PrismaRepository } from '@gitroom/nestjs-libraries/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import {
  VideoStyleDto,
  VideoStyleUsageDto,
} from '@gitroom/nestjs-libraries/dtos/video-styles/video-styles.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class VideoStylesRepository {
  constructor(
    private _videoStyle: PrismaRepository<'videoStyle'>,
    private _videoStyleUsage: PrismaRepository<'videoStyleUsage'>
  ) {}

  getStyles(orgId: string) {
    return this._videoStyle.model.videoStyle.findMany({
      where: {
        organizationId: orgId,
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        origin: true,
        description: true,
        group: true,
        cost: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  getUsage(orgId: string) {
    return this._videoStyleUsage.model.videoStyleUsage.findMany({
      where: {
        organizationId: orgId,
      },
      select: {
        integrationId: true,
        style: true,
      },
    });
  }

  async saveStyle(orgId: string, body: VideoStyleDto) {
    const { id } = await this._videoStyle.model.videoStyle.upsert({
      where: {
        id: body.id || uuidv4(),
        organizationId: orgId,
      },
      create: {
        id: body.id || uuidv4(),
        organizationId: orgId,
        name: body.name,
        origin: body.origin,
        description: body.description,
        group: body.group,
        cost: body.cost,
      },
      update: {
        name: body.name,
        origin: body.origin,
        description: body.description,
        group: body.group,
        cost: body.cost,
      },
    });

    return { id };
  }

  async deleteStyle(orgId: string, id: string) {
    await this._videoStyleUsage.model.videoStyleUsage.deleteMany({
      where: {
        organizationId: orgId,
        style: id,
      },
    });

    await this._videoStyle.model.videoStyle.update({
      where: {
        id,
        organizationId: orgId,
      },
      data: {
        deletedAt: new Date(),
      },
    });

    return { id };
  }

  async setUsage(orgId: string, body: VideoStyleUsageDto) {
    if (!body.style) {
      await this._videoStyleUsage.model.videoStyleUsage.deleteMany({
        where: {
          organizationId: orgId,
          integrationId: {
            in: body.integrations,
          },
        },
      });

      return { success: true };
    }

    for (const integrationId of body.integrations) {
      await this._videoStyleUsage.model.videoStyleUsage.upsert({
        where: {
          organizationId_integrationId: {
            organizationId: orgId,
            integrationId,
          },
        },
        create: {
          organizationId: orgId,
          integrationId,
          style: body.style,
        },
        update: {
          style: body.style,
        },
      });
    }

    return { success: true };
  }
}
