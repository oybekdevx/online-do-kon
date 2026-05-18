import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty, Min } from 'class-validator';

export class UpdateCountDto {
  @ApiProperty({ example: 3, description: 'Mahsulotning yangi miqdori (soni)' })
  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  quantity: number;
}