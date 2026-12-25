import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { tmpdir } from 'os';
import { GetOrgFromRequest } from '@gitroom/nestjs-libraries/user/org.from.request';
import { Organization } from '@prisma/client';
import { ApiTags } from '@nestjs/swagger';
import { LibraryVideosService } from '@gitroom/nestjs-libraries/database/prisma/library-videos/library-videos.service';
import { LibraryVideoDto } from '@gitroom/nestjs-libraries/dtos/library-videos/library-video.dto';
import { makeId } from '@gitroom/nestjs-libraries/services/make.is';

@ApiTags('Library Videos')
@Controller('/library-videos')
export class LibraryVideosController {
  constructor(private _libraryVideosService: LibraryVideosService) {}

  @Get('/')
  async getVideos(@GetOrgFromRequest() org: Organization) {
    return this._libraryVideosService.getVideos(org.id);
  }

  @Post('/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: process.env.VIDEO_TEMP_DIRECTORY || tmpdir(),
        filename: (req, file, cb) => cb(null, `library-video-${makeId(16)}`),
      }),
      limits: {
        fileSize: 2 * 1024 * 1024 * 1024,
      },
      fileFilter: (req, file, cb) =>
        cb(null, file.mimetype.startsWith('video/')),
    })
  )
  async uploadVideo(
    @GetOrgFromRequest() org: Organization,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: LibraryVideoDto
  ) {
    if (!file) {
      throw new BadRequestException('No video provided');
    }
    return this._libraryVideosService.createVideo(org.id, body, file);
  }

  @Put('/:id')
  async updateVideo(
    @GetOrgFromRequest() org: Organization,
    @Param('id') id: string,
    @Body() body: LibraryVideoDto
  ) {
    return this._libraryVideosService.updateVideo(org.id, id, body);
  }

  @Delete('/:id')
  async deleteVideo(
    @GetOrgFromRequest() org: Organization,
    @Param('id') id: string
  ) {
    return this._libraryVideosService.deleteVideo(org.id, id);
  }
}
