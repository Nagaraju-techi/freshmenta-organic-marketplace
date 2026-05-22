import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProductsByFarmer, getUserOrders } from '../firebase/firestoreService';
import { ProductCard } from '../components/common/ProductCard';
import { FiPackage, FiDollarSign, FiShoppingBag, FiUsers, FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './FarmerDesk.css';

export const FarmerDesk = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalSales: 0,
    totalRevenue: 0,
    totalOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    const productsResult = await getProductsByFarmer(user.uid);
    if (productsResult.success) {
      setProducts(productsResult.data);
      setStats(prev => ({ ...prev, totalProducts: productsResult.data.length }));
    }
    setLoading(false);
  };

  const statsCards = [
    { icon: <FiPackage />, label: 'Total Products', value: stats.totalProducts, color: '#22c55e' },
    { icon: <FiShoppingBag />, label: 'Total Orders', value: stats.totalOrders, color: '#3b82f6' },
    { icon: <FiDollarSign />, label: 'Total Revenue', value: `₹${stats.totalRevenue}`, color: '#f59e0b' },
    { icon: <FiUsers />, label: 'Customers Served', value: stats.totalOrders, color: '#8b5cf6' }
  ];

  return (
    <div className="farmer-desk">
      <div className="stats-grid">
        {statsCards.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ background: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <h3>{stat.label}</h3>
              <div className="stat-value">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="recent-orders">
        <div className="section-header">
          <h3>Your Products</h3>
          <Link to="/farmer/add-product" className="add-product-btn">
            <FiPlus /> Add Product
          </Link>
        </div>
        
        {loading ? (
          <div className="loading-state">Loading...</div>
        ) : products.length === 0 ? (
          <div className="no-products">
            <p>You haven't added any products yet.</p>
            <Link to="/farmer/add-product" className="btn-primary">Add Your First Product</Link>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};