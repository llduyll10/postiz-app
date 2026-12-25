import {
  ArrayMaxSize,
  IsArray,
  IsDefined,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class VideoStyleDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsString()
  @IsDefined()
  @MinLength(1)
  @MaxLength(120)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  origin?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsString()
  @IsDefined()
  @MaxLength(60)
  group: string;

  @IsIn(['free', 'paid', 'unknown'])
  cost: string;
}

export class VideoStyleUsageDto {
  @IsArray()
  @ArrayMaxSize(100)
  @IsString({ each: true })
  integrations: string[];

  @IsOptional()
  @IsString()
  @MaxLength(120)
  style?: string;
}
