import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class AddCartItemDto {
  @ApiProperty({ description: 'Ürün ID' })
  @IsInt()
  @Min(1)
  productId: number;

  @ApiPropertyOptional({ description: 'Adet', default: 1 })
  @IsInt()
  @Min(1)
  quantity?: number = 1;
}
