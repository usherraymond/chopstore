import { Controller, Get, Post, Patch, Delete, Param, Body, Req, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  
  @Post()
  create(@Req() req, @Body() body) {
    return this.ordersService.createOrder(req.user.id, body.items);
  }

  
  @Get()
  findAll(@Req() req) {
    return this.ordersService.findAllByUser(req.user.id);
  }

  
  @Get(':id')
  findOne(@Param('id') id: number, @Req() req) {
    return this.ordersService.findOne(id, req.user.id);
  }

 
  @Patch(':id')
  update(@Param('id') id: number, @Body() body, @Req() req) {
    return this.ordersService.updateOrder(id, req.user.id, body);
  }

  
  @Delete(':id')
  delete(@Param('id') id: number, @Req() req) {
    return this.ordersService.deleteOrder(id, req.user.id);
  }
}



