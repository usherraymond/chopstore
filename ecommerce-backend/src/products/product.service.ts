import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private repo: Repository<Product>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  async create(data: Partial<Product>) {
    const product = this.repo.create(data);
    return this.repo.save(product);
  }

  async update(id: number, data: Partial<Product>) {
    const product = await this.repo.findOneBy({ id });
    if (!product) throw new NotFoundException('Produit non trouvé');
    Object.assign(product, data);
    return this.repo.save(product);
  }

  async remove(id: number) {
    const product = await this.repo.findOneBy({ id });
    if (!product) throw new NotFoundException('Produit non trouvé');
    return this.repo.remove(product);
  }

  //multiplier autant de fois qu'on veut
    async duplicate(id: number, quantity: number) {
    const original = await this.repo.findOneBy({ id });
    if (!original) throw new NotFoundException('Produit non trouvé');

    // enleve id
    const { id: _, ...cloneData } = original;

    const chunkSize = 20;
    let created = 0;

    while (created < quantity) {
      const batch = Math.min(chunkSize, quantity - created);

      const clones = Array.from({ length: batch }).map(() => {
        return this.repo.create({ ...cloneData });
      });

      await this.repo.save(clones);

      created += batch;
    }

    return { duplicated: created };
  }

}
