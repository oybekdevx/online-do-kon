import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeliveryController } from './delivery.controller';
import { DeliveryService } from './delivery.service';
import { DeliveryType } from './delivery.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeliveryType])],
  controllers: [DeliveryController],
  providers: [DeliveryService],
  exports: [DeliveryService],
})
export class DeliveryModule implements OnModuleInit {
  constructor(private readonly deliveryService: DeliveryService) {}

  async onModuleInit() {
    await this.deliveryService.seed();
  }
}