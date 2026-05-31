import { describe, it, expect, beforeEach } from 'vitest';
import { ShopService } from '../../services/ShopService';
import { db } from '../../services/db';

describe('ShopService', () => {
  let shopService: ShopService;

  beforeEach(() => {
    db.orders = [];
    db.products = [
      {
        id: 'p1',
        name: 'Product 1',
        description: 'Desc 1',
        price: 100,
        stock: 5,
        imageUrl: ''
      },
      {
        id: 'p2',
        name: 'Product 2',
        description: 'Desc 2',
        price: 50,
        stock: 2,
        imageUrl: ''
      }
    ];
    shopService = new ShopService();
  });

  it('should return all products', async () => {
    const products = await shopService.getProducts();
    expect(products.length).toBe(2);
  });

  it('should return product by id', async () => {
    const product = await shopService.getProductById('p1');
    expect(product).toBeDefined();
    expect(product?.name).toBe('Product 1');
  });

  it('should successfully checkout', async () => {
    const cart = [
      { product: db.products[0], quantity: 2 },
      { product: db.products[1], quantity: 1 }
    ];
    
    const order = await shopService.checkout('user123', cart);
    
    expect(order).toBeDefined();
    expect(order.userId).toBe('user123');
    expect(order.totalAmount).toBe(250); // (100 * 2) + (50 * 1)
    expect(order.status).toBe('COMPLETED');
    expect(db.orders.length).toBe(1);
    
    // Check stock reduction
    const p1 = await shopService.getProductById('p1');
    const p2 = await shopService.getProductById('p2');
    expect(p1?.stock).toBe(3); // 5 - 2
    expect(p2?.stock).toBe(1); // 2 - 1
  });

  it('should throw error if cart is empty on checkout', async () => {
    await expect(shopService.checkout('user123', [])).rejects.toThrow('Cart is empty');
  });

  it('should throw error on checkout if product not found', async () => {
    const cart = [
      { product: { ...db.products[0], id: 'nonexistent' }, quantity: 1 }
    ];
    await expect(shopService.checkout('user123', cart)).rejects.toThrow('Product not found: nonexistent');
  });

  it('should throw error on checkout if insufficient stock', async () => {
    const cart = [
      { product: db.products[0], quantity: 10 } // Only 5 in stock
    ];
    await expect(shopService.checkout('user123', cart)).rejects.toThrow('Insufficient stock for product Product 1');
  });

  it('should return orders by user id', async () => {
    const cart = [{ product: db.products[0], quantity: 1 }];
    await shopService.checkout('user123', cart);
    
    const orders = await shopService.getOrdersByUser('user123');
    expect(orders.length).toBe(1);
    expect(orders[0].userId).toBe('user123');
  });

  it('should only return orders for the specified user', async () => {
    db.orders = [
      { id: '1', userId: 'user123', items: [], totalAmount: 10, date: '', status: 'COMPLETED', estimatedDelivery: '' },
      { id: '2', userId: 'otherUser', items: [], totalAmount: 20, date: '', status: 'COMPLETED', estimatedDelivery: '' },
      { id: '3', userId: 'user123', items: [], totalAmount: 30, date: '', status: 'COMPLETED', estimatedDelivery: '' }
    ];
    
    const orders = await shopService.getOrdersByUser('user123');
    expect(orders.length).toBe(2);
    expect(orders.every(o => o.userId === 'user123')).toBe(true);
  });
});
