import React from 'react';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiTrash2 } from 'react-icons/fi';

export const WishlistItem = ({ item, onRemove }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow p-4 flex gap-4">
      <img
        src={item.images?.[0] || 'https://via.placeholder.com/100'}
        alt={item.name}
        className="w-24 h-24 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-600 text-sm">{item.brandName}</p>
        <p className="text-green-600 font-bold mt-1">₹{item.price}</p>
        <div className="flex space-x-3 mt-2">
          <button
            onClick={() => addToCart(item)}
            className="btn-primary text-sm py-1 px-3 flex items-center space-x-1"
          >
            <FiShoppingCart />
            <span>Add to Cart</span>
          </button>
          <button
            onClick={() => onRemove(item.id)}
            className="text-red-500 hover:text-red-600"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};