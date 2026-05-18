import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class UpdateAddressDto {
  @ApiProperty({ 
    example: 'Toshkent sh., Chilonzor 9-kvartal, 12-uy', 
    description: 'Yetkazib berish manzili' 
  })
  @IsString()
  @IsNotEmpty()
  address: string;
}