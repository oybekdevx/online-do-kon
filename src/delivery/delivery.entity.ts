import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('delivery_types')
export class DeliveryType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ nullable: true })
  duration: string;
}