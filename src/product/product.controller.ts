import { Controller, Get, Post, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';

@ApiTags('Products (Mahsulotlar)')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ApiOperation({ summary: 'Hamma mahsulotlarni ko\'rish' })
  getAll() {
    return this.productService.getAllProducts();
  }

  @Get('search')
  @ApiOperation({ summary: 'Mahsulotlarni qidirish' })
  @ApiQuery({ name: 'q', description: 'Qidiruv kalit so\'zi', required: true })
  search(@Query('q') query: string) {
    return this.productService.searchProducts(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Bitta mahsulotni ID bo\'yicha ko\'rish' })
  getOne(@Param('id') id: string) {
    return this.productService.getProductById(+id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Admin: Yangi mahsulot qo\'shish' })
  create(@Req() req, @Body() dto: CreateProductDto) {
    
    return this.productService.createProduct(dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Admin: Mahsulotni o\'chirish' })
  remove(@Req() req, @Param('id') id: string) {
    return this.productService.deleteProduct(+id);
  }
}