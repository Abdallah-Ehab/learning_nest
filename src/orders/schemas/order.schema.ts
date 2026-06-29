import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

@Schema()
export class Order {
  @Prop({ required: true })
  productName?: string;

  @Prop({ required: true })
  quantity?: number;

  @Prop({ required: true })
  price?: number;

  @Prop({ required: true })
  userId?: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
