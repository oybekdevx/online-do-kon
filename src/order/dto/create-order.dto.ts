import { IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({ example: 'Toshkent, Chilonzor 12' })
  @IsOptional()
  address: string;
}