import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  
  async getAllProducts(): Promise<Product[]> {
    return await this.productRepository.find();
  }

  async getProductById(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Mahsulot topilmadi!');
    }
    return product;
  }
  async searchProducts(query: string): Promise<Product[]> {
    return await this.productRepository.find({
      where: [
        { name: Like(`%${query}%`) },
        { description: Like(`%${query}%`) }
      ]
    });
  }
  async createProduct(dto: CreateProductDto): Promise<Product> {
    const newProduct = this.productRepository.create(dto);
    return await this.productRepository.save(newProduct);
  }
  async deleteProduct(id: number): Promise<{ message: string }> {
    const product = await this.getProductById(id);
    await this.productRepository.remove(product);
    return { message: 'Mahsulot muvaffaqiyatli o\'chirildi.' };
  }
}