import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty, IsOptional, Min } from 'class-validator';

export class AddToCartDto {
  @ApiProperty({ example: 1, description: 'Savatga qo\'shilayotgan mahsulot ID raqami' })
  @IsNumber()
  @IsNotEmpty()
  product_id: number;

  @ApiProperty({ example: 1, description: 'Mahsulot soni', required: false, default: 1 })
  @IsNumber()
  @IsOptional()
  @Min(1)
  quantity?: number;
}