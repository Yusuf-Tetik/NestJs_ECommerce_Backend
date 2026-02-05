import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Headers,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { CartResponseDto } from './dto/cart-item-response.dto';

const CART_ID_HEADER = 'x-cart-id';

@ApiTags('Sepet Yönetimi')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('items')
  @ApiOperation({ summary: 'Sepete ürün ekle' })
  @ApiHeader({
    name: CART_ID_HEADER,
    required: false,
    description: 'Mevcut sepet ID (yoksa yeni sepet oluşturulur)',
  })
  @ApiResponse({
    status: 201,
    description: 'Ürün sepete eklendi',
    type: CartResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Yetersiz stok veya geçersiz istek',
  })
  @ApiResponse({ status: 404, description: 'Ürün bulunamadı' })
  async addItem(
    @Headers(CART_ID_HEADER) cartId: string | undefined,
    @Body() dto: AddCartItemDto,
  ) {
    return this.cartService.addItem(cartId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Sepetteki ürünleri listele' })
  @ApiHeader({
    name: CART_ID_HEADER,
    required: true,
    description: 'Sepet ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Sepet içeriği',
    type: CartResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Sepet bulunamadı' })
  async getCart(@Headers(CART_ID_HEADER) cartId: string | undefined) {
    return this.cartService.getCart(cartId);
  }

  @Patch('items/:productId')
  @ApiOperation({ summary: 'Sepetteki ürün adedini güncelle' })
  @ApiHeader({ name: CART_ID_HEADER, required: true })
  @ApiResponse({
    status: 200,
    description: 'Adet güncellendi',
    type: CartResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Sepet veya ürün bulunamadı' })
  async updateItem(
    @Headers(CART_ID_HEADER) cartId: string,
    @Param('productId', ParseIntPipe) productId: number,
    @Body() dto: UpdateCartItemDto,
  ) {
    if (!cartId) {
      throw new BadRequestException('x-cart-id header gerekli');
    }
    return this.cartService.updateItemQuantity(cartId, productId, dto);
  }

  @Delete('items/:productId')
  @ApiOperation({ summary: 'Sepetten ürün çıkar' })
  @ApiHeader({ name: CART_ID_HEADER, required: true })
  @ApiResponse({
    status: 200,
    description: 'Ürün sepetten çıkarıldı',
    type: CartResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Sepet veya ürün bulunamadı' })
  @HttpCode(HttpStatus.OK)
  async removeItem(
    @Headers(CART_ID_HEADER) cartId: string,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    if (!cartId) {
      throw new BadRequestException('x-cart-id header gerekli');
    }
    return this.cartService.removeItem(cartId, productId);
  }
}
