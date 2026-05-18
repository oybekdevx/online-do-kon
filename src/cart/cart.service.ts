import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './cart.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCountDto } from './dto/update-count.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartRepository: Repository<CartItem>,
  ) {}

  
  async getCart(userId: number): Promise<CartItem[]> {
    return await this.cartRepository.find({
      where: { user_id: userId },
      relations: ['product'], 
    });
  }

  
  async addToCart(userId: number, dto: AddToCartDto): Promise<CartItem> {
    const { product_id, quantity = 1 } = dto;

    
    const existingItem = await this.cartRepository.findOne({
      where: { user_id: userId, product_id },
    });

    if (existingItem) {
      existingItem.quantity += quantity;
      return await this.cartRepository.save(existingItem);
    }

    const newItem = this.cartRepository.create({
      user_id: userId,
      product_id,
      quantity,
    });

    return await this.cartRepository.save(newItem);
  }

 
  async updateCount(userId: number, itemId: number, dto: UpdateCountDto): Promise<CartItem> {
    const cartItem = await this.cartRepository.findOne({
      where: { id: itemId, user_id: userId },
    });

    if (!cartItem) {
      throw new NotFoundException('Savatdan mahsulot topilmadi!');
    }

    cartItem.quantity = dto.quantity;
    return await this.cartRepository.save(cartItem);
  }

 
  async removeFromCart(userId: number, itemId: number): Promise<{ message: string }> {
    const cartItem = await this.cartRepository.findOne({
      where: { id: itemId, user_id: userId },
    });

    if (!cartItem) {
      throw new NotFoundException('Savatdan mahsulot topilmadi!');
    }

    await this.cartRepository.remove(cartItem);
    return { message: 'Mahsulot savatdan muvaffaqiyatli o\'chirildi.' };
  }
}