import React, { useEffect, useState } from 'react';
import { ShopService } from '../services/ShopService';
import type { Product } from '../domain/models';
import { useAppContext } from '../context/AppContext';

export const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useAppContext();
  const shopService = new ShopService();

  useEffect(() => {
    shopService.getProducts().then(setProducts);
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-8">Shop</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-md border overflow-hidden">
            <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-500">
              [Image: {product.name}]
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4 h-12 overflow-hidden">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                <span className="text-sm text-gray-500">Stock: {product.stock}</span>
              </div>
              <button 
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className="w-full mt-4 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
