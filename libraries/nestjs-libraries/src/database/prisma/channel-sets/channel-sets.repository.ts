import { PrismaRepository } from '@gitroom/nestjs-libraries/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { ChannelSetDto } from '@gitroom/nestjs-libraries/dtos/channel-sets/channel-sets.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ChannelSetsRepository {
  constructor(private _channelSet: PrismaRepository<'channelSet'>) {}

  getSets(orgId: string) {
    return this._channelSet.model.channelSet.findMany({
      where: {
        organizationId: orgId,
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        color: true,
        googleAccount: true,
        links: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async saveSet(orgId: string, body: ChannelSetDto) {
    const data = {
      name: body.name,
      color: body.color,
      googleAccount: body.googleAccount || null,
      links: JSON.stringify(body.links),
    };

    const { id } = await this._channelSet.model.channelSet.upsert({
      where: {
        id: body.id || uuidv4(),
        organizationId: orgId,
      },
      create: {
        id: body.id || uuidv4(),
        organizationId: orgId,
        ...data,
      },
      update: data,
    });

    return { id };
  }

  async deleteSet(orgId: string, id: string) {
    await this._channelSet.model.channelSet.update({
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
}
