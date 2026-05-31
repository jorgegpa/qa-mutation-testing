import type { User, Product, Order } from '../domain/models';

class InMemoryDB {
  public users: User[] = [];
  public products: Product[] = [
    {
      id: 'p1',
      name: 'Wireless Headphones',
      description: 'High quality noise-canceling headphones.',
      price: 199.99,
      stock: 50,
      imageUrl: 'https://via.placeholder.com/150'
    },
    {
      id: 'p2',
      name: 'Mechanical Keyboard',
      description: 'Tactile mechanical keyboard for typing and gaming.',
      price: 89.99,
      stock: 20,
      imageUrl: 'https://via.placeholder.com/150'
    },
    {
      id: 'p3',
      name: 'Gaming Mouse',
      description: 'Ergonomic gaming mouse with customizable RGB.',
      price: 49.99,
      stock: 100,
      imageUrl: 'https://via.placeholder.com/150'
    }
  ];
  public orders: Order[] = [];
}

export const db = new InMemoryDB();
