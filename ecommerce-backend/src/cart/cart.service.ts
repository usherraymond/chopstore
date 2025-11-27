import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './cart.entity';
import { CartItem } from './cart-item.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart) private readonly cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private readonly itemRepo: Repository<CartItem>,
  ) {}

  // Créer ou récupérer le panier d’un utilisateur
  async getOrCreateCart(userId: number) {
    let cart = await this.cartRepo.findOne({ where: { userId }, relations: ['items'] });
    if (!cart) {
      cart = this.cartRepo.create({ userId, items: [] });
      cart = await this.cartRepo.save(cart);
    }
    return cart;
  }

  // Ajouter un item au panier
  async addItem(userId: number, itemData: { productId: number; name: string; qty: number; price: number }) {
    const cart = await this.getOrCreateCart(userId);
    const existingItem = cart.items.find(i => i.productId === itemData.productId);
    if (existingItem) {
      existingItem.qty += itemData.qty;
      await this.itemRepo.save(existingItem);
    } else {
      const newItem = this.itemRepo.create({ ...itemData, cart });
      cart.items.push(newItem);
      await this.itemRepo.save(newItem);
    }
    return this.getOrCreateCart(userId);
  }

  // Mettre à jour la quantité d’un item
  async updateItem(userId: number, itemId: number, qty: number) {
    const cart = await this.getOrCreateCart(userId);
    const item = cart.items.find(i => i.id === itemId);
    if (!item) throw new NotFoundException('Item introuvable');
    item.qty = qty;
    await this.itemRepo.save(item);
    return this.getOrCreateCart(userId);
  }

  // Supprimer un item
  async removeItem(userId: number, itemId: number) {
    const cart = await this.getOrCreateCart(userId);
    const item = cart.items.find(i => i.id === itemId);
    if (!item) throw new NotFoundException('Item introuvable');
    await this.itemRepo.remove(item);
    return this.getOrCreateCart(userId);
  }

  // Vider le panier
  async clearCart(userId: number) {
    const cart = await this.getOrCreateCart(userId);
    await this.itemRepo.remove(cart.items);
    return { message: 'Panier vidé' };
  }

  // Récupérer le panier
  async getCart(userId: number) {
    return this.getOrCreateCart(userId);
  }
}

