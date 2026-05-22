import { db } from './config';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  setDoc,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';

// ============ PRODUCTS ============
export const addProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, 'products'), {
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id, data: { id: docRef.id, ...productData } };
  } catch (error) {
    console.error('Error adding product:', error);
    return { success: false, error: error.message };
  }
};

export const getProducts = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: products };
  } catch (error) {
    console.error('Error getting products:', error);
    return { success: false, error: error.message, data: [] };
  }
};

export const getProductById = async (productId) => {
  try {
    const docRef = doc(db, 'products', productId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    }
    return { success: false, error: 'Product not found' };
  } catch (error) {
    console.error('Error getting product:', error);
    return { success: false, error: error.message };
  }
};

export const getProductsByFarmer = async (farmerUid) => {
  try {
    const q = query(collection(db, 'products'), where('farmerUid', '==', farmerUid));
    const querySnapshot = await getDocs(q);
    const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: products };
  } catch (error) {
    console.error('Error getting farmer products:', error);
    return { success: false, error: error.message, data: [] };
  }
};

export const updateProduct = async (productId, data) => {
  try {
    const docRef = doc(db, 'products', productId);
    await updateDoc(docRef, { ...data, updatedAt: new Date().toISOString() });
    return { success: true };
  } catch (error) {
    console.error('Error updating product:', error);
    return { success: false, error: error.message };
  }
};

export const deleteProduct = async (productId) => {
  try {
    await deleteDoc(doc(db, 'products', productId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting product:', error);
    return { success: false, error: error.message };
  }
};

// ============ CART ============
export const getCart = async (userId) => {
  try {
    const cartRef = doc(db, 'carts', userId);
    const cartDoc = await getDoc(cartRef);
    if (cartDoc.exists()) {
      return { success: true, data: cartDoc.data().items || [] };
    }
    return { success: true, data: [] };
  } catch (error) {
    console.error('Error getting cart:', error);
    return { success: false, error: error.message, data: [] };
  }
};

export const updateCart = async (userId, items) => {
  try {
    await setDoc(doc(db, 'carts', userId), {
      items,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating cart:', error);
    return { success: false, error: error.message };
  }
};

export const addToCart = async (userId, product) => {
  try {
    const cartRef = doc(db, 'carts', userId);
    const cartDoc = await getDoc(cartRef);
    
    if (cartDoc.exists()) {
      const currentItems = cartDoc.data().items || [];
      const existingItemIndex = currentItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        currentItems[existingItemIndex].quantity += 1;
        await updateDoc(cartRef, { items: currentItems, updatedAt: new Date().toISOString() });
      } else {
        await updateDoc(cartRef, { 
          items: [...currentItems, { ...product, quantity: 1 }],
          updatedAt: new Date().toISOString()
        });
      }
    } else {
      await setDoc(cartRef, {
        items: [{ ...product, quantity: 1 }],
        updatedAt: new Date().toISOString()
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Error adding to cart:', error);
    return { success: false, error: error.message };
  }
};

export const removeFromCart = async (userId, productId) => {
  try {
    const cartRef = doc(db, 'carts', userId);
    const cartDoc = await getDoc(cartRef);
    
    if (cartDoc.exists()) {
      const currentItems = cartDoc.data().items || [];
      const updatedItems = currentItems.filter(item => item.id !== productId);
      await updateDoc(cartRef, { items: updatedItems, updatedAt: new Date().toISOString() });
    }
    return { success: true };
  } catch (error) {
    console.error('Error removing from cart:', error);
    return { success: false, error: error.message };
  }
};

export const updateCartItemQuantity = async (userId, productId, quantity) => {
  try {
    const cartRef = doc(db, 'carts', userId);
    const cartDoc = await getDoc(cartRef);
    
    if (cartDoc.exists()) {
      const currentItems = cartDoc.data().items || [];
      const updatedItems = currentItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
      await updateDoc(cartRef, { items: updatedItems, updatedAt: new Date().toISOString() });
    }
    return { success: true };
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    return { success: false, error: error.message };
  }
};

export const clearCart = async (userId) => {
  try {
    await setDoc(doc(db, 'carts', userId), {
      items: [],
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error clearing cart:', error);
    return { success: false, error: error.message };
  }
};

// ============ WISHLIST ============
export const getWishlist = async (userId) => {
  try {
    const wishlistRef = doc(db, 'wishlists', userId);
    const wishlistDoc = await getDoc(wishlistRef);
    if (wishlistDoc.exists()) {
      return { success: true, data: wishlistDoc.data().items || [] };
    }
    return { success: true, data: [] };
  } catch (error) {
    console.error('Error getting wishlist:', error);
    return { success: false, error: error.message, data: [] };
  }
};

export const updateWishlist = async (userId, items) => {
  try {
    await setDoc(doc(db, 'wishlists', userId), {
      items,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating wishlist:', error);
    return { success: false, error: error.message };
  }
};

export const addToWishlist = async (userId, product) => {
  try {
    const wishlistRef = doc(db, 'wishlists', userId);
    const wishlistDoc = await getDoc(wishlistRef);
    
    if (wishlistDoc.exists()) {
      const currentItems = wishlistDoc.data().items || [];
      if (!currentItems.some(item => item.id === product.id)) {
        await updateDoc(wishlistRef, { 
          items: [...currentItems, product],
          updatedAt: new Date().toISOString()
        });
      }
    } else {
      await setDoc(wishlistRef, {
        items: [product],
        updatedAt: new Date().toISOString()
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    return { success: false, error: error.message };
  }
};

export const removeFromWishlist = async (userId, productId) => {
  try {
    const wishlistRef = doc(db, 'wishlists', userId);
    const wishlistDoc = await getDoc(wishlistRef);
    
    if (wishlistDoc.exists()) {
      const currentItems = wishlistDoc.data().items || [];
      const updatedItems = currentItems.filter(item => item.id !== productId);
      await updateDoc(wishlistRef, { items: updatedItems, updatedAt: new Date().toISOString() });
    }
    return { success: true };
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    return { success: false, error: error.message };
  }
};

// ============ ORDERS ============
export const createOrder = async (orderData) => {
  try {
    const docRef = await addDoc(collection(db, 'orders'), {
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating order:', error);
    return { success: false, error: error.message };
  }
};

export const getUserOrders = async (userId) => {
  try {
    const q = query(collection(db, 'orders'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const orders = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error getting user orders:', error);
    return { success: false, error: error.message, data: [] };
  }
};

export const getOrderById = async (orderId) => {
  try {
    const docRef = doc(db, 'orders', orderId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    }
    return { success: false, error: 'Order not found' };
  } catch (error) {
    console.error('Error getting order:', error);
    return { success: false, error: error.message };
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    const docRef = doc(db, 'orders', orderId);
    await updateDoc(docRef, { 
      status, 
      updatedAt: new Date().toISOString() 
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating order:', error);
    return { success: false, error: error.message };
  }
};

// ============ COMPLAINTS ============
export const addComplaint = async (complaintData) => {
  try {
    const docRef = await addDoc(collection(db, 'complaints'), {
      ...complaintData,
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding complaint:', error);
    return { success: false, error: error.message };
  }
};

export const getUserComplaints = async (userId) => {
  try {
    const q = query(collection(db, 'complaints'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const complaints = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: complaints };
  } catch (error) {
    console.error('Error getting complaints:', error);
    return { success: false, error: error.message, data: [] };
  }
};

// ============ USERS ============
export const getUserData = async (userId) => {
  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('Error getting user data:', error);
    return { success: false, error: error.message };
  }
};

export const updateUserData = async (userId, data) => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, { ...data, updatedAt: new Date().toISOString() });
    return { success: true };
  } catch (error) {
    console.error('Error updating user data:', error);
    return { success: false, error: error.message };
  }
};

// ============ FARMER STATS ============
export const getFarmerStats = async (farmerUid) => {
  try {
    const productsResult = await getProductsByFarmer(farmerUid);
    const ordersQuery = query(collection(db, 'orders'), where('farmerUid', '==', farmerUid));
    const ordersSnapshot = await getDocs(ordersQuery);
    
    const totalProducts = productsResult.data.length;
    const totalOrders = ordersSnapshot.size;
    const totalRevenue = ordersSnapshot.docs.reduce((sum, doc) => sum + (doc.data().total || 0), 0);
    
    return { 
      success: true, 
      data: { totalProducts, totalOrders, totalRevenue }
    };
  } catch (error) {
    console.error('Error getting farmer stats:', error);
    return { success: false, error: error.message };
  }
};