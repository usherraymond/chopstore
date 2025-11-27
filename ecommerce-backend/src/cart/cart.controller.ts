import { Controller, Get, Post, Patch, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Req() req) {
    return this.cartService.getCart(req.user.id);
  }

  @Post('item')
  addItem(@Req() req, @Body() body: { productId: number; name: string; qty: number; price: number }) {
    return this.cartService.addItem(req.user.id, body);
  }

  @Patch('item/:id')
  updateItem(@Req() req, @Param('id') id: number, @Body() body: { qty: number }) {
    return this.cartService.updateItem(req.user.id, +id, body.qty);
  }

  @Delete('item/:id')
  removeItem(@Req() req, @Param('id') id: number) {
    return this.cartService.removeItem(req.user.id, +id);
  }

  @Delete('clear')
  clearCart(@Req() req) {
    return this.cartService.clearCart(req.user.id);
  }
}

