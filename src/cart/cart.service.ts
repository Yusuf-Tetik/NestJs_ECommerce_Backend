import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart-item.entity';
import { ProductsService } from '../products/products.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

export interface CartView {
  cartId: number;
  items: Array<{
    id: number;
    productId: number;
    quantity: number;
    product: {
      id: number;
      name: string;
      price: number;
      imageUrl: string | null;
      stock: number;
    };
    lineTotal: number;
  }>;
  totalAmount: number;
}

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private readonly cartItemRepository: Repository<CartItem>,
    private readonly productsService: ProductsService,
  ) {}

  async getOrCreateCart(cartId: string | undefined): Promise<Cart> {
    if (cartId) {
      const id = parseInt(cartId, 10);
      if (!isNaN(id)) {
        const cart = await this.cartRepository.findOne({
          where: { id },
          relations: ['items', 'items.product'],
        });
        if (cart) return cart;
      }
    }
    const cart = this.cartRepository.create();
    return this.cartRepository.save(cart);
  }

  async addItem(
    cartId: string | undefined,
    dto: AddCartItemDto,
  ): Promise<CartView> {
    await this.productsService.checkStock(dto.productId, dto.quantity ?? 1);
    const cart = await this.getOrCreateCart(cartId);

    let item = await this.cartItemRepository.findOne({
      where: { cartId: cart.id, productId: dto.productId },
      relations: ['product'],
    });

    if (item) {
      const newQty = item.quantity + (dto.quantity ?? 1);
      await this.productsService.checkStock(dto.productId, newQty);
      item.quantity = newQty;
      await this.cartItemRepository.save(item);
    } else {
      item = this.cartItemRepository.create({
        cartId: cart.id,
        productId: dto.productId,
        quantity: dto.quantity ?? 1,
      });
      await this.cartItemRepository.save(item);
    }

    return this.getCartView(cart.id);
  }

  async getCart(cartId: string | undefined): Promise<CartView> {
    if (!cartId) {
      return {
        cartId: 0,
        items: [],
        totalAmount: 0,
      };
    }
    const id = parseInt(cartId, 10);
    if (isNaN(id)) {
      return { cartId: 0, items: [], totalAmount: 0 };
    }
    const cart = await this.cartRepository.findOne({
      where: { id },
      relations: ['items', 'items.product'],
    });
    if (!cart) {
      throw new NotFoundException('Sepet bulunamadı');
    }
    return this.getCartView(cart.id);
  }

  async updateItemQuantity(
    cartId: string,
    productId: number,
    dto: UpdateCartItemDto,
  ): Promise<CartView> {
    const cartIdNum = parseInt(cartId, 10);
    if (isNaN(cartIdNum)) throw new NotFoundException('Sepet bulunamadı');
    await this.productsService.checkStock(productId, dto.quantity);
    const item = await this.cartItemRepository.findOne({
      where: { cartId: cartIdNum, productId },
      relations: ['cart'],
    });
    if (!item) {
      throw new NotFoundException('Sepette bu ürün bulunamadı');
    }
    item.quantity = dto.quantity;
    await this.cartItemRepository.save(item);
    return this.getCartView(cartIdNum);
  }

  async removeItem(cartId: string, productId: number): Promise<CartView> {
    const cartIdNum = parseInt(cartId, 10);
    if (isNaN(cartIdNum)) throw new NotFoundException('Sepet bulunamadı');
    const result = await this.cartItemRepository.delete({
      cartId: cartIdNum,
      productId,
    });
    if (result.affected === 0) {
      throw new NotFoundException('Sepette bu ürün bulunamadı');
    }
    return this.getCartView(cartIdNum);
  }

  private async getCartView(cartId: number): Promise<CartView> {
    const cart = await this.cartRepository.findOne({
      where: { id: cartId },
      relations: ['items', 'items.product'],
    });
    if (!cart) {
      throw new NotFoundException('Sepet bulunamadı');
    }

    const items = cart.items.map((item) => {
      const price = Number(item.product.price);
      const lineTotal = price * item.quantity;
      return {
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        product: {
          id: item.product.id,
          name: item.product.name,
          price,
          imageUrl: item.product.imageUrl,
          stock: item.product.stock,
        },
        lineTotal,
      };
    });

    const totalAmount = items.reduce((sum, i) => sum + i.lineTotal, 0);

    return {
      cartId: cart.id,
      items,
      totalAmount,
    };
  }

  async getCartEntity(cartId: number): Promise<Cart> {
    const cart = await this.cartRepository.findOne({
      where: { id: cartId },
      relations: ['items', 'items.product'],
    });
    if (!cart) {
      throw new NotFoundException('Sepet bulunamadı');
    }
    return cart;
  }
}
