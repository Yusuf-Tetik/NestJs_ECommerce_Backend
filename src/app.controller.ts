import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      message: 'E-Ticaret Backend API',
      docs: '/api/docs',
      endpoints: {
        products: '/api/products',
        cart: '/api/cart',
        auth: '/api/auth',
        orders: '/api/orders',
      },
    };
  }
}
