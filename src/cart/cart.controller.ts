import { Controller, Post, Get, Patch, Delete, Req, UseGuards, Param, Body } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags, ApiParam, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCountDto } from './dto/update-count.dto';

@ApiTags('Cart (Savat)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Savat ichidagi mahsulotlarni ko\'rish' })
  getCart(@Req() req) {
    return this.cartService.getCart(+req.user.sub);
  }

  @Post('add')
  @ApiOperation({ summary: 'Savatga mahsulot qo\'shish' })
  @ApiBody({ type: AddToCartDto })
  addToCart(@Req() req, @Body() dto: AddToCartDto) {
    return this.cartService.addToCart(+req.user.sub, dto);
  }

  @Patch(':id/update')
  @ApiOperation({ summary: 'Savatdagi mahsulot miqdorini o\'zgartirish' })
  @ApiParam({ name: 'id', description: 'Savat elementi (CartItem) ID raqami', type: Number })
  @ApiBody({ type: UpdateCountDto })
  updateCount(@Req() req, @Param('id') id: string, @Body() dto: UpdateCountDto) {
    return this.cartService.updateCount(+req.user.sub, +id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Savatdan mahsulotni o\'chirish' })
  @ApiParam({ name: 'id', description: 'Savat elementi (CartItem) ID raqami', type: Number })
  removeFromCart(@Req() req, @Param('id') id: string) {
    return this.cartService.removeFromCart(+req.user.sub, +id);
  }
}