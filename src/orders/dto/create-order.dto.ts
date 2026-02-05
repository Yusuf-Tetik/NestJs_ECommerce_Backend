import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ description: 'Sepet ID' })
  @IsInt()
  @Min(1)
  cartId: number;
}
