import { ApiProperty } from '@nestjs/swagger';

export class CartItemProductDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  price: number;

  @ApiProperty({ nullable: true })
  imageUrl: string | null;

  @ApiProperty()
  stock: number;
}

export class CartItemResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  productId: number;

  @ApiProperty()
  quantity: number;

  @ApiProperty({ type: CartItemProductDto })
  product: CartItemProductDto;

  @ApiProperty()
  lineTotal: number;
}

export class CartResponseDto {
  @ApiProperty()
  cartId: number;

  @ApiProperty({ type: [CartItemResponseDto] })
  items: CartItemResponseDto[];

  @ApiProperty()
  totalAmount: number;
}
