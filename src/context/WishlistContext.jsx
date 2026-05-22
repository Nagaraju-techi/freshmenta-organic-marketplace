import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getWishlist, updateWishlist, addToWishlist as addToWishlistService, removeFromWishlist as removeFromWishlistService } from '../firebase/firestoreService';
import toast from 'react-hot-toast';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    if (user) {
      loadWishlist();
    } else {
      setWishlistItems([]);
    }
  }, [user]);

  const loadWishlist = async () => {
    if (!user) return;
    const result = await getWishlist(user.uid);
    if (result.success) {
      setWishlistItems(result.data);
    }
  };

  const saveWishlist = async (items) => {
    if (!user) return;
    await updateWishlist(user.uid, items);
  };

  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      if (prev.find(item => item.id === product.id)) {
        toast.error('Already in wishlist');
        return prev;
      }
      const newItems = [...prev, product];
      saveWishlist(newItems);
      toast.success('Added to wishlist');
      return newItems;
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => {
      const newItems = prev.filter(item => item.id !== productId);
      saveWishlist(newItems);
      toast.success('Removed from wishlist');
      return newItems;
    });
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      wishlistCount: wishlistItems.length,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      refreshWishlist: loadWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};