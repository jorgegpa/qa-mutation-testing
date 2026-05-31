import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ShopService } from '../services/ShopService';
import type { Order } from '../domain/models';
import { Link } from 'react-router-dom';

export const Profile = () => {
  const { user } = useAppContext();
  const [orders, setOrders] = useState<Order[]>([]);
  const shopService = new ShopService();

  useEffect(() => {
    if (user) {
      shopService.getOrdersByUser(user.id).then(setOrders);
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="bg-white p-6 rounded-lg shadow-md border mb-8">
        <h2 className="text-2xl font-bold mb-4">Profile Information</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <h3 className="text-xl font-bold mb-4">Order History</h3>
      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white p-4 rounded-lg shadow border">
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Order #{order.id}</span>
                <span className="text-gray-500">{new Date(order.date).toLocaleDateString()}</span>
              </div>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
              <Link to={`/receipt/${order.id}`} className="text-blue-600 hover:underline mt-2 inline-block">View Receipt</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
