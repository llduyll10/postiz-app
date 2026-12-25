import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { GetOrgFromRequest } from '@gitroom/nestjs-libraries/user/org.from.request';
import { Organization } from '@prisma/client';
import { ApiTags } from '@nestjs/swagger';
import { VideoStylesService } from '@gitroom/nestjs-libraries/database/prisma/video-styles/video-styles.service';
import {
  VideoStyleDto,
  VideoStyleUsageDto,
} from '@gitroom/nestjs-libraries/dtos/video-styles/video-styles.dto';

@ApiTags('Video Styles')
@Controller('/video-styles')
export class VideoStylesController {
  constructor(private _videoStylesService: VideoStylesService) {}

  @Get('/')
  async getStyles(@GetOrgFromRequest() org: Organization) {
    return this._videoStylesService.getStyles(org.id);
  }

  @Post('/')
  async saveStyle(
    @GetOrgFromRequest() org: Organization,
    @Body() body: VideoStyleDto
  ) {
    return this._videoStylesService.saveStyle(org.id, body);
  }

  @Put('/usage')
  async setUsage(
    @GetOrgFromRequest() org: Organization,
    @Body() body: VideoStyleUsageDto
  ) {
    return this._videoStylesService.setUsage(org.id, body);
  }

  @Delete('/:id')
  async deleteStyle(
    @GetOrgFromRequest() org: Organization,
    @Param('id') id: string
  ) {
    return this._videoStylesService.deleteStyle(org.id, id);
  }
}
