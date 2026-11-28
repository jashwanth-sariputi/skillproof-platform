import { IsArray, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCandidateProfileDto {
  @ApiProperty({ required: false, example: 'Senior Distributed Systems Architect' })
  @IsString()
  @IsOptional()
  headline?: string;

  @ApiProperty({ required: false, example: 'Specializing in high-throughput Raft consensus and Rust/Python systems.' })
  @IsString()
  @IsOptional()
  bio?: string;

  @ApiProperty({ required: false, example: 'alexchen-dev' })
  @IsString()
  @IsOptional()
  githubUsername?: string;

  @ApiProperty({ required: false, example: ['Staff Software Engineer', 'Distributed Systems Lead'] })
  @IsArray()
  @IsOptional()
  careerGoals?: string[];

  @ApiProperty({ required: false, example: ['Python', 'Distributed Systems', 'Algorithms & Data Structures'] })
  @IsArray()
  @IsOptional()
  targetSkills?: string[];
}
