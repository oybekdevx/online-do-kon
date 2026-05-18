import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './order.entity';
import { UpdateAddressDto } from './dto/update-address.dto';
import { UpdateDeliveryDto } from './dto/update-delivery.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) { }


  async createOrder(userId: number): Promise<Order> {
    const newOrder = this.orderRepository.create({
      user_id: userId,
      status: OrderStatus.PENDING,
    });

    return await this.orderRepository.save(newOrder);
  }


  async getOrders(userId: number): Promise<Order[]> {
    return await this.orderRepository.find({
      where: { user_id: userId },
      relations: ['deliveryType'],
    });
  }


  async updateAddress(userId: number, orderId: number, dto: UpdateAddressDto): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id: orderId, user_id: userId }
    });

    if (!order) {
      throw new NotFoundException('Buyurtma topilmadi!');
    }

    order.address = dto.address;
    return await this.orderRepository.save(order);
  }


  async updateDelivery(userId: number, orderId: number, dto: UpdateDeliveryDto): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id: orderId, user_id: userId }
    });

    if (!order) {
      throw new NotFoundException('Buyurtma topilmadi!');
    }

    order.delivery_type_id = dto.delivery_type_id;
    return await this.orderRepository.save(order);
  }
}