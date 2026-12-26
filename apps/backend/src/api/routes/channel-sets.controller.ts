import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { GetOrgFromRequest } from '@gitroom/nestjs-libraries/user/org.from.request';
import { Organization } from '@prisma/client';
import { ApiTags } from '@nestjs/swagger';
import { ChannelSetsService } from '@gitroom/nestjs-libraries/database/prisma/channel-sets/channel-sets.service';
import { ChannelSetDto } from '@gitroom/nestjs-libraries/dtos/channel-sets/channel-sets.dto';

@ApiTags('Channel Sets')
@Controller('/channel-sets')
export class ChannelSetsController {
  constructor(private _channelSetsService: ChannelSetsService) {}

  @Get('/')
  async getSets(@GetOrgFromRequest() org: Organization) {
    return this._channelSetsService.getSets(org.id);
  }

  @Post('/')
  async saveSet(
    @GetOrgFromRequest() org: Organization,
    @Body() body: ChannelSetDto
  ) {
    return this._channelSetsService.saveSet(org.id, body);
  }

  @Delete('/:id')
  async deleteSet(
    @GetOrgFromRequest() org: Organization,
    @Param('id') id: string
  ) {
    return this._channelSetsService.deleteSet(org.id, id);
  }
}
