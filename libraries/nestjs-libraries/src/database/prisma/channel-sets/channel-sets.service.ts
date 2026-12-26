import { Injectable } from '@nestjs/common';
import { ChannelSetsRepository } from '@gitroom/nestjs-libraries/database/prisma/channel-sets/channel-sets.repository';
import { ChannelSetDto } from '@gitroom/nestjs-libraries/dtos/channel-sets/channel-sets.dto';

@Injectable()
export class ChannelSetsService {
  constructor(private _channelSetsRepository: ChannelSetsRepository) {}

  async getSets(orgId: string) {
    const sets = await this._channelSetsRepository.getSets(orgId);

    return sets.map((set) => {
      let links = [];
      try {
        links = JSON.parse(set.links);
      } catch (err) {
        links = [];
      }

      return { ...set, links };
    });
  }

  saveSet(orgId: string, body: ChannelSetDto) {
    return this._channelSetsRepository.saveSet(orgId, body);
  }

  deleteSet(orgId: string, id: string) {
    return this._channelSetsRepository.deleteSet(orgId, id);
  }
}
