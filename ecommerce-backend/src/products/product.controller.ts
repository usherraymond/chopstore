import { Controller, Get, Post, Param, Body, Put, Delete, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { ProductService } from './product.service';
import { Product } from './product.entity';

@Controller('products')
export class ProductController {
  constructor(private readonly service: ProductService) { }

  @Get()
  findAll(): Promise<Product[]> {
    return this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Product> {
    const product = await this.service.findOne(id);
    if (!product) {
      throw new NotFoundException(`Produit avec id ${id} non trouvé`);
    }
    return product;
  }

  @Post()
  create(@Body() body: Partial<Product>): Promise<Product> {
    return this.service.create(body);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() body: Partial<Product>): Promise<Product> {
    const updated = await this.service.update(id, body);
    if (!updated) throw new NotFoundException(`Produit avec id ${id} non trouvé`);
    return updated;
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<Product> {
    const deleted = await this.service.remove(id);
    if (!deleted) throw new NotFoundException(`Produit avec id ${id} non trouvé`);
    return deleted;
  }

  //multiplier autant de fois qu'on veut
  @Post(':id/duplicate')
  duplicate(
    @Param('id', ParseIntPipe) id: number,
    @Body('quantity') quantity: number,
  ) {
    return this.service.duplicate(id, quantity);
  }


}

