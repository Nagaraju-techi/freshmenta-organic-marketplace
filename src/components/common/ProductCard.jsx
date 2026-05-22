import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import './ProductCard.css';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();

  if (!product) return null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    addToWishlist(product);
  };

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-wrapper">
          <img src={product.image || product.images?.[0]} alt={product.name} className="product-image" />
          {product.isVerified && (
            <span className="verified-badge">✓ Verified</span>
          )}
          {discount > 0 && (
            <span className="discount-badge">{discount}% OFF</span>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-brand">{product.brand}</p>
          
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className={`star ${i < Math.floor(product.rating || 4) ? 'filled' : ''}`} />
              ))}
            </div>
            <span className="reviews">({product.reviews || 0})</span>
          </div>
          
          <div className="product-price">
            <span className="current-price">₹{product.price}</span>
            {product.originalPrice && (
              <span className="original-price">₹{product.originalPrice}</span>
            )}
          </div>
          
          <div className="product-actions">
            <button onClick={handleAddToCart} className="add-to-cart-btn">
              <FiShoppingCart /> Add to Cart
            </button>
            <button onClick={handleWishlist} className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}>
              <FiHeart />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};