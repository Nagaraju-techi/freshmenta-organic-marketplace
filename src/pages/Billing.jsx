import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const Billing = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Order placed successfully!');
    clearCart();
    navigate('/orders');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
            <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-1">Full Name *</label><input type="text" required className="input-field" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">Email *</label><input type="email" required className="input-field" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">Phone *</label><input type="tel" required className="input-field" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">Address *</label><input type="text" required className="input-field" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">City *</label><input type="text" required className="input-field" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">State *</label><input type="text" required className="input-field" value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">PIN Code *</label><input type="text" required className="input-field" value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">Payment Method</label><select className="input-field" value={formData.paymentMethod} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}><option value="cod">Cash on Delivery</option><option value="online">Online Payment</option></select></div>
            </div>
            <button type="submit" className="w-full btn-primary mt-4">Place Order</button>
          </form>
        </div>
        <div className="bg-white rounded-lg shadow p-6 h-fit sticky top-24">
          <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between mb-2 text-sm">
              <span>{item.name} x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-green-600">₹{getCartTotal()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};