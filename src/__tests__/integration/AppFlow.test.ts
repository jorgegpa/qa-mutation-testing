import { describe, it, expect, beforeEach } from 'vitest';
import { AuthService } from '../../services/AuthService';
import { ShopService } from '../../services/ShopService';
import { db } from '../../services/db';

describe('Application Flow Integration', () => {
  let authService: AuthService;
  let shopService: ShopService;

  beforeEach(() => {
    db.users = [];
    db.orders = [];
    db.products = [
      {
        id: 'p1',
        name: 'Wireless Headphones',
        description: 'High quality',
        price: 199.99,
        stock: 50,
        imageUrl: 'https://via.placeholder.com/150'
      }
    ];
    authService = new AuthService();
    shopService = new ShopService();
  });

  it('should allow a new user to sign up, view products, and checkout', async () => {
    // 1. Sign up
    const user = await authService.signup('integration@test.com', 'password', 'Integration User');
    expect(user).toBeDefined();

    // 2. Login
    const loggedInUser = await authService.login('integration@test.com', 'password');
    expect(loggedInUser.id).toBe(user.id);

    // 3. View Products
    const products = await shopService.getProducts();
    expect(products.length).toBeGreaterThan(0);
    const product = products[0];

    // 4. Create Cart
    const cart = [{ product, quantity: 2 }];

    // 5. Checkout
    const order = await shopService.checkout(loggedInUser.id, cart);
    expect(order).toBeDefined();
    expect(order.totalAmount).toBe(product.price * 2);

    // 6. View Orders
    const orders = await shopService.getOrdersByUser(loggedInUser.id);
    expect(orders.length).toBe(1);
    expect(orders[0].id).toBe(order.id);

    // 7. Verify stock updated
    const updatedProduct = await shopService.getProductById(product.id);
    expect(updatedProduct?.stock).toBe(48); // 50 - 2
  });
});
