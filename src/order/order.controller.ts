import { Controller, Post, Get, Patch, Req, UseGuards, Param, Body } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags, ApiParam, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrderService } from './order.service';
import { UpdateAddressDto } from './dto/update-address.dto';
import { UpdateDeliveryDto } from './dto/update-delivery.dto';

@ApiTags('Orders (Buyurtmalar)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({ summary: 'Buyurtma berish (Harid qilish)' })
  createOrder(@Req() req) {
    return this.orderService.createOrder(+req.user.sub);
  }

  @Get()
  @ApiOperation({ summary: 'Buyurtmalarni ko\'rish' })
  getOrders(@Req() req) {
    return this.orderService.getOrders(+req.user.sub);
  }

  @Patch(':id/address')
  @ApiOperation({ summary: 'Manzil belgilash' })
  @ApiParam({ name: 'id', description: 'Buyurtma ID raqami', type: Number })
  @ApiBody({ type: UpdateAddressDto })
  updateAddress(@Req() req, @Param('id') id: string, @Body() dto: UpdateAddressDto) {
    return this.orderService.updateAddress(+req.user.sub, +id, dto);
  }

  @Patch(':id/delivery')
  @ApiOperation({ summary: 'Delivery turini tanlash' })
  @ApiParam({ name: 'id', description: 'Buyurtma ID raqami', type: Number })
  @ApiBody({ type: UpdateDeliveryDto })
  updateDelivery(@Req() req, @Param('id') id: string, @Body() dto: UpdateDeliveryDto) {
    return this.orderService.updateDelivery(+req.user.sub, +id, dto);
  }
}