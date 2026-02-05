import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return API info with docs and endpoints', () => {
      const result = appController.getInfo();
      expect(result).toHaveProperty('message', 'E-Ticaret Backend API');
      expect(result).toHaveProperty('docs', '/api/docs');
      expect(result).toHaveProperty('endpoints');
      expect(result.endpoints).toEqual({
        products: '/api/products',
        cart: '/api/cart',
        auth: '/api/auth',
        orders: '/api/orders',
      });
    });
  });
});
