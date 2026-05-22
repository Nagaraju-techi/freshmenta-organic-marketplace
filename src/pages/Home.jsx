import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/common/ProductCard';
import { FiTruck, FiShield, FiAward, FiClock } from 'react-icons/fi';
import './Home.css';

export const Home = () => {
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  // Safe check for products
  const fruits = products?.filter(p => p?.category === 'Fruits')?.slice(0, 4) || [];
  const vegetables = products?.filter(p => p?.category === 'Vegetables')?.slice(0, 4) || [];
  const featuredProducts = products?.slice(0, 8) || [];

  const features = [
    { icon: <FiTruck />, title: 'Free Delivery', description: 'On orders above ₹500' },
    { icon: <FiShield />, title: '100% Organic', description: 'Certified organic products' },
    { icon: <FiAward />, title: 'Farm Fresh', description: 'Directly from farmers' },
    { icon: <FiClock />, title: 'Quick Delivery', description: 'Within 24 hours' }
  ];

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner"></div>
        <p>Loading fresh organic products...</p>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Fresh Organic Fruits & Vegetables</h1>
          <p className="hero-subtitle">
            Directly from local organic farms to your doorstep. 
            100% chemical-free, naturally grown produce.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn-primary">Shop Now</Link>
            <Link to="/products?category=Fruits" className="btn-secondary">Explore Fruits</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresh Fruits Section */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Fresh Fruits 🍎</h2>
            <Link to="/products?category=Fruits" className="view-all">View All →</Link>
          </div>
          {fruits.length === 0 ? (
            <div className="no-products">No fruits available at the moment</div>
          ) : (
            <div className="products-grid">
              {fruits.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Fresh Vegetables Section */}
      <section className="products-section alt-bg">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Fresh Vegetables 🥬</h2>
            <Link to="/products?category=Vegetables" className="view-all">View All →</Link>
          </div>
          {vegetables.length === 0 ? (
            <div className="no-products">No vegetables available at the moment</div>
          ) : (
            <div className="products-grid">
              {vegetables.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products 🌟</h2>
            <Link to="/products" className="view-all">View All →</Link>
          </div>
          {featuredProducts.length === 0 ? (
            <div className="no-products">No products available</div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section for Farmers */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Are you an Organic Farmer?</h2>
            <p>Join FreshMenta to sell your fresh produce directly to customers</p>
            <Link to="/register?role=farmer" className="btn-primary">Become a Seller</Link>
          </div>
        </div>
      </section>
    </div>
  );
};