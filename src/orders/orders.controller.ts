import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';

@ApiTags('Sipariş (Bonus)')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UseGuards(OptionalJwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Sepeti siparişe dönüştür' })
  @ApiResponse({ status: 201, description: 'Sipariş oluşturuldu' })
  @ApiResponse({ status: 400, description: 'Sepet boş veya geçersiz' })
  @ApiResponse({ status: 404, description: 'Sepet bulunamadı' })
  async create(
    @Body() dto: CreateOrderDto,
    @CurrentUser() user?: { id: number } | null,
  ) {
    return this.ordersService.create(dto, user?.id);
  }

  @Get()
  @ApiOperation({ summary: 'Tüm siparişleri listele' })
  @ApiResponse({ status: 200, description: 'Sipariş listesi' })
  async findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Sipariş detayı' })
  @ApiResponse({ status: 200, description: 'Sipariş detayı' })
  @ApiResponse({ status: 404, description: 'Sipariş bulunamadı' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }
}
