import React from 'react';
import { Link } from 'react-router-dom';

export const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/products?category=${category.name}`}
      className={`${category.color} p-6 rounded-lg text-center hover:shadow-lg transition transform hover:-translate-y-1`}
    >
      <div className="text-4xl mb-2">{category.icon}</div>
      <h3 className="font-semibold text-gray-800">{category.name}</h3>
      <p className="text-sm text-gray-600 mt-1">{category.count} products</p>
    </Link>
  );
};