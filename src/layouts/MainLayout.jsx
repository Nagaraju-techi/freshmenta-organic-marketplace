import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        cartCount={getCartCount()} 
        wishlistCount={wishlistItems.length} 
        user={user} 
        onLogout={logout} 
      />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};