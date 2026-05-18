import { Controller, Get } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Delivery')
@Controller('delivery')
export class DeliveryController {
  constructor(private readonly deliveryService: DeliveryService) {}

  @Get('types')
  @ApiOperation({ summary: 'Yetkazib berish turlari' })
  findAll() {
    return this.deliveryService.findAll();
  }
}