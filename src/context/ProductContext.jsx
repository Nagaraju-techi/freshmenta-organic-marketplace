import React, { createContext, useContext, useState, useEffect } from 'react';
import { getProducts } from '../firebase/firestoreService';
import { dummyProducts } from '../api/dummyProducts';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories] = useState(['All', 'Fruits', 'Vegetables']);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const result = await getProducts();
      if (result.success && result.data && result.data.length > 0) {
        setProducts(result.data);
        setFilteredProducts(result.data);
      } else {
        // Use dummy products as fallback
        setProducts(dummyProducts);
        setFilteredProducts(dummyProducts);
      }
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts(dummyProducts);
      setFilteredProducts(dummyProducts);
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = (category) => {
    if (!products || products.length === 0) return;
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p?.category === category));
    }
  };

  const searchProducts = (query) => {
    if (!products || products.length === 0) return;
    if (!query?.trim()) {
      setFilteredProducts(products);
    } else {
      const searchTerm = query.toLowerCase();
      setFilteredProducts(products.filter(p =>
        p?.name?.toLowerCase().includes(searchTerm) ||
        p?.description?.toLowerCase().includes(searchTerm) ||
        p?.brand?.toLowerCase().includes(searchTerm)
      ));
    }
  };

  const sortProducts = (sortBy) => {
    if (!filteredProducts || filteredProducts.length === 0) return;
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'price_low':
        sorted.sort((a, b) => (a?.price || 0) - (b?.price || 0));
        break;
      case 'price_high':
        sorted.sort((a, b) => (b?.price || 0) - (a?.price || 0));
        break;
      case 'rating':
        sorted.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
        break;
      default:
        sorted.sort((a, b) => (b?.id || 0) - (a?.id || 0));
    }
    setFilteredProducts(sorted);
  };

  const getProduct = async (id) => {
    const numericId = parseInt(id);
    const product = products?.find(p => p?.id === numericId);
    if (product) return product;
    
    // Fallback to dummy products
    return dummyProducts.find(p => p?.id === numericId);
  };

  const value = {
    products: products || [],
    filteredProducts: filteredProducts || [],
    loading,
    categories,
    filterByCategory,
    searchProducts,
    sortProducts,
    getProduct,
    refreshProducts: loadProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};