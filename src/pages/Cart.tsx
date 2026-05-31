import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ShopService } from '../services/ShopService';
import { useNavigate } from 'react-router-dom';

export const Cart = () => {
  const { cart, removeFromCart, clearCart, user } = useAppContext();
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const shopService = new ShopService();

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (!user) return;
    setIsProcessing(true);
    setError('');
    try {
      const order = await shopService.checkout(user.id, cart);
      clearCart();
      navigate(`/receipt/${order.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return <div className="text-center mt-20 text-xl">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-8">Review Cart</h2>
      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}
      
      <div className="bg-white rounded-lg shadow-md border p-6 mb-8">
        {cart.map(item => (
          <div key={item.product.id} className="flex justify-between items-center border-b py-4 last:border-0">
            <div>
              <h4 className="font-bold">{item.product.name}</h4>
              <p className="text-sm text-gray-500">${item.product.price.toFixed(2)} x {item.quantity}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => removeFromCart(item.product.id)} className="text-red-600 hover:underline">Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border flex justify-between items-center">
        <div>
          <p className="text-lg">Estimated Delivery: <strong>3 Days</strong></p>
          <p className="text-2xl font-bold mt-2">Total: ${total.toFixed(2)}</p>
        </div>
        <button 
          onClick={handleCheckout} 
          disabled={isProcessing}
          className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-green-700 disabled:bg-gray-400"
        >
          {isProcessing ? 'Processing...' : 'Complete Purchase'}
        </button>
      </div>
    </div>
  );
};
