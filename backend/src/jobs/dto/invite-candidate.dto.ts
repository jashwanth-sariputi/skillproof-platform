import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class InviteCandidateDto {
  @ApiProperty({ example: 'candidate-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  candidateId: string;

  @ApiProperty({ example: 'assessment-uuid' })
  @IsString()
  @IsNotEmpty()
  assessmentId: string;
}
