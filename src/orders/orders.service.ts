import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order, OrderDocument } from './schemas/order.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async findAll(userId: number) {
    return this.orderModel.find({ userId }).exec();
  }

  async findOne(userId: number, orderId: string) {
    const order = await this.orderModel
      .findOne({ _id: orderId, userId })
      .exec();
    if (!order)
      throw new NotFoundException(
        `Order #${orderId} not found for user #${userId}`,
      );
    return order;
  }

  async create(userId: number, dto: CreateOrderDto) {
    const order = new this.orderModel({ ...dto, userId });
    return order.save();
  }

  async update(userId: number, orderId: string, dto: UpdateOrderDto) {
    const order = await this.orderModel
      .findOneAndUpdate({ _id: orderId, userId }, dto, { new: true })
      .exec();
    if (!order)
      throw new NotFoundException(
        `Order #${orderId} not found for user #${userId}`,
      );
    return order;
  }

  async remove(userId: number, orderId: string) {
    const result = await this.orderModel
      .deleteOne({ _id: orderId, userId })
      .exec();
    if (result.deletedCount === 0)
      throw new NotFoundException(
        `Order #${orderId} not found for user #${userId}`,
      );
  }
}
