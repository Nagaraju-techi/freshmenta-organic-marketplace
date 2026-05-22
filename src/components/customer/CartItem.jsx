import React from 'react';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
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
        <div className="flex items-center space-x-3 mt-2">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="p-1 border rounded hover:bg-gray-100"
          >
            <FiMinus />
          </button>
          <span className="font-semibold w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-1 border rounded hover:bg-gray-100"
          >
            <FiPlus />
          </button>
          <button
            onClick={() => onRemove(item.id)}
            className="ml-4 text-red-500 hover:text-red-600"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-lg">₹{item.price * item.quantity}</p>
      </div>
    </div>
  );
};