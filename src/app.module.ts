import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { User } from './user/user.entity';
import { ProductModule } from './product/product.module';
import { Product } from './product/product.entity';
import { CartModule } from './cart/cart.module';
import { CartItem } from './cart/cart.entity';
import { OrderModule } from './order/order.module';
import { Order } from './order/order.entity';
import { DeliveryModule } from './delivery/delivery.module';
import { DeliveryType } from './delivery/delivery.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: +process.env.DB_PORT || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'oybek08',
      database: process.env.DB_DATABASE || '8-oy-imtihon',
      entities: [User, Product, CartItem, Order, DeliveryType], 
      synchronize: true,
    }),
    AuthModule,
    ProductModule,
    CartModule,
    OrderModule,
    DeliveryModule,
  ],
})
export class AppModule {}