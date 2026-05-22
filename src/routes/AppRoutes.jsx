import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MainLayout } from '../layouts/MainLayout';
import { FarmerLayout } from '../layouts/FarmerLayout';
import { ProtectedRoute } from '../components/common/ProtectedRoute';

// Customer Pages
import { Home } from '../pages/Home';
import { Products } from '../pages/Products';
import { ProductDetails } from '../pages/ProductDetails';
import { Cart } from '../pages/Cart';
import { Wishlist } from '../pages/Wishlist';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Profile } from '../pages/Profile';
import { Orders } from '../pages/Orders';

// Farmer Pages
import { FarmerDesk } from '../pages/FarmerDesk';
import { UploadProduct } from '../pages/UploadProduct';
import { BrandRegistration } from '../pages/BrandRegistration';

export const AppRoutes = () => {
  const { user, userRole } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/products" element={<MainLayout><Products /></MainLayout>} />
      <Route path="/product/:id" element={<MainLayout><ProductDetails /></MainLayout>} />
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
      
      {/* Customer Routes */}
      <Route path="/cart" element={<ProtectedRoute><MainLayout><Cart /></MainLayout></ProtectedRoute>} />
      <Route path="/wishlist" element={<ProtectedRoute><MainLayout><Wishlist /></MainLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><MainLayout><Profile /></MainLayout></ProtectedRoute>} />
      <Route path="/orders" element={<ProtectedRoute><MainLayout><Orders /></MainLayout></ProtectedRoute>} />
      
      {/* Farmer Routes */}
      <Route path="/farmer" element={<ProtectedRoute allowedRoles={['farmer']}><FarmerLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/farmer/dashboard" />} />
        <Route path="dashboard" element={<FarmerDesk />} />
        <Route path="products" element={<FarmerDesk />} />
        <Route path="add-product" element={<UploadProduct />} />
        <Route path="brand" element={<BrandRegistration />} />
      </Route>
      
      {/* 404 Page */}
      <Route path="*" element={<div className="text-center py-20"><h1 className="text-4xl font-bold">404 - Page Not Found</h1></div>} />
    </Routes>
  );
};