export const dummyProducts = [
  {
    id: 1,
    name: 'Organic Red Apples',
    price: 180,
    originalPrice: 220,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    images: ['https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400'],
    rating: 4.5,
    reviews: 128,
    stock: 50,
    isVerified: true,
    brand: 'Fresh Farms',
    unit: 'kg',
    description: 'Fresh organic apples from Himachal Pradesh. Naturally grown without pesticides.',
    benefits: ['Rich in Fiber', 'Boosts Immunity', 'Good for Heart'],
    certifications: ['USDA Organic', 'India Organic']
  },
  {
    id: 2,
    name: 'Fresh Bananas',
    price: 60,
    originalPrice: 80,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
    images: ['https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400'],
    rating: 4.7,
    reviews: 245,
    stock: 100,
    isVerified: true,
    brand: 'Green Harvest',
    unit: 'dozen',
    description: 'Sweet and ripe organic bananas. Rich in potassium.',
    benefits: ['High in Potassium', 'Natural Energy', 'Good for Digestion'],
    certifications: ['India Organic']
  },
  {
    id: 3,
    name: 'Sweet Oranges',
    price: 120,
    originalPrice: 150,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400',
    images: ['https://images.unsplash.com/photo-1547514701-42782101795e?w=400'],
    rating: 4.9,
    reviews: 312,
    stock: 60,
    isVerified: true,
    brand: 'Organic Valley',
    unit: 'kg',
    description: 'Juicy and sweet organic oranges. High in Vitamin C.',
    benefits: ['Rich in Vitamin C', 'Boosts Immunity', 'Good for Skin'],
    certifications: ['USDA Organic']
  },
  {
    id: 4,
    name: 'Fresh Tomatoes',
    price: 40,
    originalPrice: 60,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
    images: ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400'],
    rating: 4.5,
    reviews: 234,
    stock: 80,
    isVerified: true,
    brand: 'Fresh Farms',
    unit: 'kg',
    description: 'Farm-fresh organic tomatoes. Perfect for salads.',
    benefits: ['Rich in Lycopene', 'Good for Heart', 'Anti-inflammatory'],
    certifications: ['India Organic']
  },
  {
    id: 5,
    name: 'Fresh Carrots',
    price: 50,
    originalPrice: 70,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?w=400',
    images: ['https://images.unsplash.com/photo-1447175008436-054170c2e979?w=400'],
    rating: 4.6,
    reviews: 189,
    stock: 75,
    isVerified: true,
    brand: "Nature's Basket",
    unit: 'kg',
    description: 'Crunchy and sweet organic carrots. Rich in beta-carotene.',
    benefits: ['Good for Eyesight', 'Rich in Vitamin A', 'Boosts Immunity'],
    certifications: ['USDA Organic']
  },
  {
    id: 6,
    name: 'Green Broccoli',
    price: 80,
    originalPrice: 100,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
    images: ['https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400'],
    rating: 4.8,
    reviews: 167,
    stock: 45,
    isVerified: true,
    brand: 'Green Harvest',
    unit: 'kg',
    description: 'Fresh organic broccoli. Rich in fiber and vitamins.',
    benefits: ['Rich in Fiber', 'Anti-cancer Properties', 'Good for Digestion'],
    certifications: ['USDA Organic', 'Non-GMO']
  },
  {
    id: 7,
    name: 'Fresh Spinach',
    price: 40,
    originalPrice: 60,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
    images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400'],
    rating: 4.7,
    reviews: 156,
    stock: 40,
    isVerified: true,
    brand: 'Fresh Farms',
    unit: 'bundle',
    description: 'Fresh spinach leaves. Packed with iron and vitamins.',
    benefits: ['Rich in Iron', 'Good for Bones', 'Boosts Energy'],
    certifications: ['India Organic']
  },
  {
    id: 8,
    name: 'Organic Grapes',
    price: 150,
    originalPrice: 180,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400',
    images: ['https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400'],
    rating: 4.8,
    reviews: 198,
    stock: 35,
    isVerified: true,
    brand: 'Organic Valley',
    unit: 'kg',
    description: 'Sweet and seedless organic grapes.',
    benefits: ['Rich in Antioxidants', 'Good for Heart', 'Anti-aging'],
    certifications: ['USDA Organic']
  }
];

export const categories = [
  { id: 1, name: 'All', icon: '🌱', color: '#22c55e' },
  { id: 2, name: 'Fruits', icon: '🍎', color: '#ef4444' },
  { id: 3, name: 'Vegetables', icon: '🥬', color: '#22c55e' }
];

export const getProductsByCategory = (category) => {
  if (category === 'All') return dummyProducts;
  return dummyProducts.filter(p => p.category === category);
};

export const searchProducts = (query) => {
  return dummyProducts.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );
};

export const getProduct = (id) => {
  return dummyProducts.find(p => p.id === parseInt(id));
};