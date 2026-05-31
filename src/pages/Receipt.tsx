import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopService } from '../services/ShopService';
import type { Order } from '../domain/models';
import { useAppContext } from '../context/AppContext';

export const Receipt = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { user } = useAppContext();
  const [order, setOrder] = useState<Order | null>(null);
  const shopService = new ShopService();

  useEffect(() => {
    if (user && orderId) {
      shopService.getOrdersByUser(user.id).then(orders => {
        const found = orders.find(o => o.id === orderId);
        if (found) setOrder(found);
      });
    }
  }, [user, orderId]);

  if (!order) return <div className="text-center mt-20">Loading receipt...</div>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg border">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-green-600 mb-2">Purchase Successful!</h2>
        <p className="text-gray-600">Thank you for your order.</p>
      </div>

      <div className="border-t border-b py-4 mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-bold">Order ID:</span>
          <span>{order.id}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="font-bold">Date:</span>
          <span>{new Date(order.date).toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-bold">Estimated Delivery:</span>
          <span>{new Date(order.estimatedDelivery).toLocaleDateString()}</span>
        </div>
      </div>

      <h3 className="font-bold mb-4">Items:</h3>
      <div className="mb-6">
        {order.items.map(item => (
          <div key={item.product.id} className="flex justify-between py-2">
            <span>{item.quantity}x {item.product.name}</span>
            <span>${(item.product.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between text-xl font-bold border-t pt-4 mb-8">
        <span>Total Paid:</span>
        <span>${order.totalAmount.toFixed(2)}</span>
      </div>

      <div className="text-center">
        <Link to="/shop" className="text-blue-600 hover:underline mr-6">Continue Shopping</Link>
        <Link to="/profile" className="text-blue-600 hover:underline">View Profile</Link>
      </div>
    </div>
  );
};
