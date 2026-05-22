import { useWishlist } from '../context/WishlistContext';

export const useWishlistHook = () => {
  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useWishlist();
  
  return {
    wishlistItems,
    wishlistCount: wishlistItems.length,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  };
};