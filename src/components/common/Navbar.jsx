import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FiShoppingCart, FiHeart, FiUser, FiLogOut, FiMenu, FiX, FiTruck } from 'react-icons/fi';
import './Navbar.css';

export const Navbar = () => {
  const { user, userRole, logout } = useAuth();
  const { getCartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const cartCount = getCartCount();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">FreshMenta</Link>
        
        {/* Desktop Navigation */}
        <div className="nav-links desktop">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          
          {/* Show Farmer Desk only for farmers */}
          {userRole === 'farmer' && (
            <Link to="/farmer-desk" className="nav-link farmer-link">
              <FiTruck /> Farmer Desk
            </Link>
          )}
          
          <Link to="/wishlist" className="nav-link wishlist-link">
            <FiHeart />
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </Link>
          
          <Link to="/cart" className="nav-link cart-link">
            <FiShoppingCart />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          
          {user ? (
            <div className="user-info">
              <Link to="/profile" className="user-name">
                <FiUser /> {user.name?.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                <FiLogOut /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="login-btn">Login</Link>
          )}
        </div>
        
        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/products" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Products</Link>
          
          {/* Show Farmer Desk only for farmers */}
          {userRole === 'farmer' && (
            <Link to="/farmer-desk" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              <FiTruck /> Farmer Desk
            </Link>
          )}
          
          <Link to="/wishlist" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            Wishlist ({wishlistCount})
          </Link>
          <Link to="/cart" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            Cart ({cartCount})
          </Link>
          {user ? (
            <>
              <Link to="/profile" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Profile</Link>
              <button onClick={handleLogout} className="mobile-logout-btn">Logout</button>
            </>
          ) : (
            <Link to="/login" className="mobile-login-btn" onClick={() => setIsMenuOpen(false)}>Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};