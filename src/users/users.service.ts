import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateOrderDto } from '../orders/dto/create-order.dto';
import { UpdateOrderDto } from '../orders/dto/update-order.dto';

export interface Order {
  id: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  orders: Order[];
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private userIdCounter = 1;
  private orderIdCounter = 1;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  create(dto: CreateUserDto): User {
    const user: User = { id: this.userIdCounter++, ...dto, orders: [] };
    this.users.push(user);
    return user;
  }

  update(id: number, dto: UpdateUserDto): User {
    const user = this.findOne(id);
    if (dto.name !== undefined) user.name = dto.name;
    if (dto.email !== undefined) user.email = dto.email;
    return user;
  }

  remove(id: number): void {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User #${id} not found`);
    this.users.splice(index, 1);
  }

  findAllOrders(userId: number): Order[] {
    return this.findOne(userId).orders;
  }

  findOneOrder(userId: number, orderId: number): Order {
    const user = this.findOne(userId);
    const order = user.orders.find((o) => o.id === orderId);
    if (!order)
      throw new NotFoundException(
        `Order #${orderId} not found for user #${userId}`,
      );
    return order;
  }

  createOrder(userId: number, dto: CreateOrderDto): Order {
    const user = this.findOne(userId);
    const order: Order = {
      id: this.orderIdCounter++,
      productName: dto.productName!,
      quantity: dto.quantity!,
      price: dto.price!,
    };
    user.orders.push(order);
    return order;
  }

  updateOrder(userId: number, orderId: number, dto: UpdateOrderDto): Order {
    const order = this.findOneOrder(userId, orderId);
    if (dto.productName !== undefined) order.productName = dto.productName;
    if (dto.quantity !== undefined) order.quantity = dto.quantity;
    if (dto.price !== undefined) order.price = dto.price;
    return order;
  }

  removeOrder(userId: number, orderId: number): void {
    const user = this.findOne(userId);
    const index = user.orders.findIndex((o) => o.id === orderId);
    if (index === -1)
      throw new NotFoundException(
        `Order #${orderId} not found for user #${userId}`,
      );
    user.orders.splice(index, 1);
  }
}
