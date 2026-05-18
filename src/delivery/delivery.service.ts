import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeliveryType } from './delivery.entity';

@Injectable()
export class DeliveryService {
  constructor(
    @InjectRepository(DeliveryType)
    private deliveryRepository: Repository<DeliveryType>,
  ) {}

  async findAll(): Promise<DeliveryType[]> {
    return this.deliveryRepository.find();
  }

  async seed(): Promise<void> {
    const count = await this.deliveryRepository.count();
    if (count === 0) {
      await this.deliveryRepository.save([
        { name: 'Standard', description: '3-5 kun', price: 15000, duration: '3-5 days' },
        { name: 'Express', description: '1-2 kun', price: 35000, duration: '1-2 days' },
        { name: 'Same Day', description: 'Bugun', price: 60000, duration: 'Today' },
      ]);
    }
  }
}