import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/common/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { FiHeart } from 'react-icons/fi';
import './Wishlist.css';

export const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="wishlist-container">
          <div className="empty-wishlist">
            <div className="empty-wishlist-icon">
              <FiHeart />
            </div>
            <h3>Your wishlist is empty</h3>
            <p>Save your favorite items here</p>
            <Link to="/products" className="browse-btn">Browse Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <div className="wishlist-header">
          <h1 className="wishlist-title">My Wishlist</h1>
          <p className="wishlist-subtitle">{wishlistItems.length} items saved</p>
        </div>
        <div className="wishlist-grid">
          {wishlistItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};