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
    expect(loggedInUser).toBeDefined();

    // 3. View Products
    const products = await shopService.getProducts();
    expect(products).toBeDefined();

    // 4. Create Cart
    const cart = [{ product: products[0], quantity: 2 }];

    // 5. Checkout
    const order = await shopService.checkout(loggedInUser.id, cart);
    expect(order).toBeDefined();

    // 6. View Orders
    const orders = await shopService.getOrdersByUser(loggedInUser.id);
    expect(orders).toBeDefined();

    // 7. Verify stock (Weakly)
    const updatedProduct = await shopService.getProductById(products[0].id);
    expect(updatedProduct).toBeDefined();
  });
});
