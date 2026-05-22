import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/common/ProductCard';
import { useProducts } from '../context/ProductContext';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import './Products.css';

export const Products = () => {
  const [searchParams] = useSearchParams();
  const { 
    filteredProducts = [], 
    loading = true, 
    categories = ['All', 'Fruits', 'Vegetables'], 
    filterByCategory, 
    searchProducts, 
    sortProducts 
  } = useProducts();
  
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (filterByCategory) {
      filterByCategory(selectedCategory);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (searchProducts) {
      searchProducts(searchTerm);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (sortProducts) {
      sortProducts(sortBy);
    }
  }, [sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (window.innerWidth < 768) {
      setShowFilters(false);
    }
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setSortBy('newest');
    if (filterByCategory) filterByCategory('All');
    if (searchProducts) searchProducts('');
    if (sortProducts) sortProducts('newest');
  };

  return (
    <div className="products-page">
      <div className="products-container">
        {/* Filter Button for Mobile */}
        <button className="mobile-filter-btn" onClick={() => setShowFilters(!showFilters)}>
          <FiFilter /> Filters
        </button>
        
        {/* Sidebar */}
        <div className={`products-sidebar ${showFilters ? 'active' : ''}`}>
          <div className="sidebar-card">
            <div className="sidebar-header">
              <h3 className="sidebar-title">Categories</h3>
              {showFilters && (
                <button className="close-filters" onClick={() => setShowFilters(false)}>
                  <FiX />
                </button>
              )}
            </div>
            
            <div className="category-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
            
            <button className="reset-filters" onClick={clearFilters}>
              Reset All Filters
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="products-main">
          <div className="search-section">
            <div className="search-input-wrapper">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search for fruits, vegetables..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          
          <div className="results-info">
            <span className="results-count">{filteredProducts.length} products found</span>
          </div>
          
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading fresh products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="no-products">
              <div className="no-products-icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your search or filter criteria</p>
              <button className="reset-filters" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};