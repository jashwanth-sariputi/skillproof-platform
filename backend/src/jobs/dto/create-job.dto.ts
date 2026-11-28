import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class JobSkillRequirementDto {
  @ApiProperty({ example: 'skill-uuid' })
  @IsString()
  @IsNotEmpty()
  skillId: string;

  @ApiProperty({ example: 70.0 })
  @IsNumber()
  minScore: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  isMandatory: boolean;

  @ApiProperty({ example: 1.0 })
  @IsNumber()
  weight: number;
}

export class CreateJobDto {
  @ApiProperty({ example: 'Lead Distributed Systems Engineer' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Architect scalable real-time consensus services with high availability.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'San Francisco, CA / Remote' })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiProperty({ type: [JobSkillRequirementDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => JobSkillRequirementDto)
  requirements: JobSkillRequirementDto[];
}
