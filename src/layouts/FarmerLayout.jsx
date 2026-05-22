import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiPackage, FiPlus, FiShoppingBag, FiSettings, FiLogOut, FiHome, FiStar } from 'react-icons/fi';

export const FarmerLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { path: '/farmer/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { path: '/farmer/products', icon: <FiPackage />, label: 'My Products' },
    { path: '/farmer/add-product', icon: <FiPlus />, label: 'Add Product' },
    { path: '/farmer/orders', icon: <FiShoppingBag />, label: 'Orders' },
    { path: '/farmer/brand', icon: <FiStar />, label: 'Brand Registration' },
    { path: '/farmer/settings', icon: <FiSettings />, label: 'Settings' }
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg fixed h-full overflow-y-auto">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-green-600">FreshMenta</h2>
          <p className="text-gray-600 mt-2">Farmer Dashboard</p>
        </div>
        
        <div className="p-4">
          <div className="mb-6 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Welcome back,</p>
            <p className="font-semibold text-green-700">{user?.name}</p>
          </div>
          
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-green-50 hover:text-green-600 transition-all duration-300"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 rounded-lg hover:bg-red-50 transition-all duration-300"
            >
              <FiLogOut className="text-xl" />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="ml-72 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};