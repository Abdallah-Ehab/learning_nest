import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly usersService: UsersService) {}

  findAll(userId: number) {
    return this.usersService.findAllOrders(userId);
  }

  findOne(userId: number, orderId: number) {
    return this.usersService.findOneOrder(userId, orderId);
  }

  create(userId: number, dto: CreateOrderDto) {
    return this.usersService.createOrder(userId, dto);
  }

  update(userId: number, orderId: number, dto: UpdateOrderDto) {
    return this.usersService.updateOrder(userId, orderId, dto);
  }

  remove(userId: number, orderId: number) {
    this.usersService.removeOrder(userId, orderId);
  }
}
