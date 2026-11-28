import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SubmitCodeDto {
  @ApiProperty({ example: 'challenge-uuid' })
  @IsString()
  @IsNotEmpty()
  challengeId: string;

  @ApiProperty({ example: 'python' })
  @IsString()
  @IsNotEmpty()
  language: string;

  @ApiProperty({ example: 'class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n' })
  @IsString()
  @IsNotEmpty()
  code: string;
}
