import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty } from 'class-validator';

export class UpdateDeliveryDto {
  @ApiProperty({ 
    example: 1, 
    description: 'DeliveryType jadvalidagi tegishli tur ID raqami' 
  })
  @IsNumber()
  @IsNotEmpty()
  delivery_type_id: number;
}