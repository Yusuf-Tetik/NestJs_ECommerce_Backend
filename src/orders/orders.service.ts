import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CartService } from '../cart/cart.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
    private readonly cartService: CartService,
  ) {}

  async create(dto: CreateOrderDto, userId?: number): Promise<Order> {
    const cart = await this.cartService.getCartEntity(dto.cartId);
    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException('Sepet boş, sipariş oluşturulamaz');
    }

    let totalAmount = 0;
    const order = this.orderRepository.create({
      cartId: cart.id,
      userId: userId ?? null,
      status: 'pending',
      totalAmount: 0,
    });
    const savedOrder = await this.orderRepository.save(order);

    for (const cartItem of cart.items) {
      const price = Number(cartItem.product.price);
      const lineTotal = price * cartItem.quantity;
      totalAmount += lineTotal;
      const orderItem = this.orderItemRepository.create({
        orderId: savedOrder.id,
        productId: cartItem.productId,
        quantity: cartItem.quantity,
        unitPrice: price,
      });
      await this.orderItemRepository.save(orderItem);
    }

    savedOrder.totalAmount = totalAmount;
    await this.orderRepository.save(savedOrder);

    return this.findOne(savedOrder.id);
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['items', 'items.product'],
    });
    if (!order) {
      throw new NotFoundException(`Sipariş bulunamadı: ${id}`);
    }
    return order;
  }

  async findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: ['items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }
}
