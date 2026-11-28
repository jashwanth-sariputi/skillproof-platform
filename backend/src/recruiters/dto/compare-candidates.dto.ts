import { IsArray, ArrayMinSize, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CompareCandidatesDto {
  @ApiProperty({ example: ['candidate-uuid-1', 'candidate-uuid-2'], description: 'Array of Candidate IDs to compare' })
  @IsArray()
  @ArrayMinSize(2)
  @IsString({ each: true })
  candidateIds: string[];
}
