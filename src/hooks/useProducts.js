import { useProducts } from '../context/ProductContext';

export const useProductsHook = () => {
  const {
    products,
    filteredProducts,
    loading,
    categories,
    filterByCategory,
    searchProducts,
    sortProducts,
    getProduct,
    refreshProducts
  } = useProducts();
  
  return {
    products,
    filteredProducts,
    loading,
    categories,
    filterByCategory,
    searchProducts,
    sortProducts,
    getProduct,
    refreshProducts
  };
};