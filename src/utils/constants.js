export const APP_NAME = 'FreshMenta';
export const APP_TAGLINE = 'Fresh Organic Fruits & Vegetables';

export const CATEGORIES = [
  { id: 1, name: 'All', icon: '🌱', color: '#22c55e' },
  { id: 2, name: 'Fruits', icon: '🍎', color: '#ef4444' },
  { id: 3, name: 'Vegetables', icon: '🥬', color: '#22c55e' }
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' }
];

export const SHIPPING_COST = 0;
export const FREE_SHIPPING_THRESHOLD = 500;

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

export const PAYMENT_METHODS = [
  { id: 'cod', name: 'Cash on Delivery', icon: '💰' },
  { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
  { id: 'upi', name: 'UPI', icon: '📱' }
];