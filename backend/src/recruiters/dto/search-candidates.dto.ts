import { IsArray, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class SearchCandidatesDto {
  @ApiProperty({ required: false, example: 'Distributed Systems' })
  @IsString()
  @IsOptional()
  skill?: string;

  @ApiProperty({ required: false, example: 70 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  minProficiency?: number;

  @ApiProperty({ required: false, example: 0.7 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  minConfidence?: number;

  @ApiProperty({ required: false, example: 'Alex' })
  @IsString()
  @IsOptional()
  query?: string;
}
