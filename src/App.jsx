import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ProductProvider } from './context/ProductContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Wishlist } from './pages/Wishlist';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { FarmerDesk } from './pages/FarmerDesk';
import { UploadProduct } from './pages/UploadProduct';
import { BrandRegistration } from './pages/BrandRegistration';
import './styles/globals.css';
import './styles/animations.css';

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <div className="app">
                <Navbar />
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  
                  {/* Protected Customer Routes */}
                  <Route path="/cart" element={
                    <ProtectedRoute>
                      <Cart />
                    </ProtectedRoute>
                  } />
                  <Route path="/wishlist" element={
                    <ProtectedRoute>
                      <Wishlist />
                    </ProtectedRoute>
                  } />
                  <Route path="/profile" element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } />
                  
                  {/* Protected Farmer Routes - Only accessible by farmers */}
                  <Route path="/farmer-desk" element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <FarmerDesk />
                    </ProtectedRoute>
                  } />
                  <Route path="/farmer/add-product" element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <UploadProduct />
                    </ProtectedRoute>
                  } />
                  <Route path="/farmer/brand" element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <BrandRegistration />
                    </ProtectedRoute>
                  } />
                </Routes>
                <Footer />
                <Toaster position="bottom-right" />
              </div>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;