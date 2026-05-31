import { db } from './db';
import type { Product, CartItem, Order } from '../domain/models';

export class ShopService {
  async getProducts(): Promise<Product[]> {
    return db.products;
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return db.products.find(p => p.id === id);
  }

  async checkout(userId: string, cart: CartItem[]): Promise<Order> {
    if (cart.length === 0) {
      throw new Error('Cart is empty');
    }

    let totalAmount = 0;

    for (const item of cart) {
      const product = db.products.find(p => p.id === item.product.id);
      if (!product) {
        throw new Error('Product not found: ' + item.product.id);
      }
      if (product.stock < item.quantity) {
        throw new Error('Insufficient stock for product ' + product.name);
      }
      totalAmount += product.price * item.quantity;
    }

    for (const item of cart) {
      const product = db.products.find(p => p.id === item.product.id)!;
      product.stock -= item.quantity;
    }

    const order: Order = {
      id: Date.now().toString(),
      userId,
      items: cart,
      totalAmount,
      date: new Date().toISOString(),
      status: 'COMPLETED',
      estimatedDelivery: '2026-01-01'
    };

    db.orders.push(order);
    return order;
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    return db.orders.filter(o => o.userId === userId);
  }
}
