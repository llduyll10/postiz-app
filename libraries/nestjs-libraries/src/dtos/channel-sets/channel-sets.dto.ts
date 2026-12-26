import {
  ArrayMaxSize,
  IsArray,
  IsDefined,
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ChannelSetLinkDto {
  @IsIn(['youtube', 'facebook', 'tiktok'])
  platform: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  @Matches(/^(https:\/\/.+)?$/)
  url?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  integrationId?: string;
}

export class ChannelSetDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsString()
  @IsDefined()
  @MinLength(1)
  @MaxLength(80)
  name: string;

  @IsString()
  @Matches(/^#[0-9a-fA-F]{6}$/)
  color: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  googleAccount?: string;

  @IsArray()
  @ArrayMaxSize(12)
  @ValidateNested({ each: true })
  @Type(() => ChannelSetLinkDto)
  links: ChannelSetLinkDto[];
}
