export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  date: string;
  status: 'COMPLETED';
  estimatedDelivery: string;
}
