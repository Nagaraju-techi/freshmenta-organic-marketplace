export const fetchDummyProducts = async () => {
  try {
    const response = await fetch('https://dummyjson.com/products?limit=20');
    const data = await response.json();
    
    // Filter only fruits and vegetables
    const fruitsAndVeggies = data.products.filter(product => {
      const category = product.category?.toLowerCase();
      return category === 'fruits' || 
             category === 'vegetables' || 
             category === 'groceries' ||
             product.title?.toLowerCase().includes('apple') ||
             product.title?.toLowerCase().includes('banana') ||
             product.title?.toLowerCase().includes('orange') ||
             product.title?.toLowerCase().includes('tomato') ||
             product.title?.toLowerCase().includes('potato') ||
             product.title?.toLowerCase().includes('onion') ||
             product.title?.toLowerCase().includes('carrot') ||
             product.title?.toLowerCase().includes('broccoli');
    });
    
    return fruitsAndVeggies.map((product, index) => ({
      id: `api_${product.id}`,
      name: product.title,
      price: Math.floor(product.price * 70),
      originalPrice: Math.floor(product.price * 90),
      stock: product.stock,
      category: product.category === 'fruits' ? 'Fruits' : 'Vegetables',
      description: `Fresh organic ${product.title.toLowerCase()} grown using natural farming methods. No pesticides, no chemicals. Directly sourced from local organic farmers.`,
      certifications: ['USDA Organic', 'India Organic'],
      images: [product.thumbnail, ...(product.images || [])],
      brandName: ['Fresh Farms', 'Organic Valley', 'Green Harvest', 'Nature\'s Basket'][index % 4],
      isVerified: true,
      rating: (Math.random() * 1.5 + 3.5).toFixed(1),
      reviewCount: Math.floor(Math.random() * 300) + 20,
      fromApi: true
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

// Fetch fresh fruits and vegetables images from external API
export const fetchFreshProducts = async () => {
  try {
    // Using Lorem Picsum for fresh produce images
    const fruitsList = [
      { name: 'Organic Red Apples', price: 180, unit: 'kg', category: 'Fruits' },
      { name: 'Fresh Bananas', price: 60, unit: 'dozen', category: 'Fruits' },
      { name: 'Sweet Oranges', price: 120, unit: 'kg', category: 'Fruits' },
      { name: 'Juicy Mangoes', price: 250, unit: 'kg', category: 'Fruits' },
      { name: 'Fresh Strawberries', price: 200, unit: 'box', category: 'Fruits' },
      { name: 'Organic Grapes', price: 150, unit: 'kg', category: 'Fruits' },
      { name: 'Fresh Pomegranates', price: 160, unit: 'kg', category: 'Fruits' },
      { name: 'Organic Tomatoes', price: 40, unit: 'kg', category: 'Vegetables' },
      { name: 'Fresh Potatoes', price: 30, unit: 'kg', category: 'Vegetables' },
      { name: 'Organic Onions', price: 35, unit: 'kg', category: 'Vegetables' },
      { name: 'Fresh Carrots', price: 50, unit: 'kg', category: 'Vegetables' },
      { name: 'Green Broccoli', price: 80, unit: 'kg', category: 'Vegetables' },
      { name: 'Fresh Spinach', price: 40, unit: 'bundle', category: 'Vegetables' },
      { name: 'Organic Cauliflower', price: 45, unit: 'piece', category: 'Vegetables' },
      { name: 'Fresh Capsicum', price: 60, unit: 'kg', category: 'Vegetables' }
    ];
    
    return fruitsList.map((item, index) => ({
      id: `fresh_${index}`,
      name: item.name,
      price: item.price,
      originalPrice: Math.floor(item.price * 1.3),
      stock: Math.floor(Math.random() * 100) + 50,
      category: item.category,
      unit: item.unit,
      description: `Fresh organic ${item.name.toLowerCase()} directly from our partner farms. Grown using traditional organic methods without any harmful pesticides or chemicals. Harvested at peak ripeness for maximum flavor and nutrition.`,
      certifications: ['USDA Organic', 'India Organic', 'Non-GMO'],
      images: getImageForProduct(item.name, index),
      brandName: ['Fresh Farms', 'Organic Valley', 'Green Harvest', 'Nature\'s Basket'][index % 4],
      isVerified: true,
      rating: (Math.random() * 1 + 4).toFixed(1),
      reviewCount: Math.floor(Math.random() * 200) + 50,
      inStock: true,
      organic: true
    }));
  } catch (error) {
    console.error('Error fetching fresh products:', error);
    return [];
  }
};

// Helper function to get appropriate images for each product
const getImageForProduct = (name, index) => {
  const imageMap = {
    'Organic Red Apples': 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    'Fresh Bananas': 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
    'Sweet Oranges': 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400',
    'Juicy Mangoes': 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400',
    'Fresh Strawberries': 'https://images.unsplash.com/photo-1464965911861-746a04b4bca5?w=400',
    'Organic Grapes': 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400',
    'Fresh Pomegranates': 'https://images.unsplash.com/photo-1541344999736-1b9d74f2c66a?w=400',
    'Organic Tomatoes': 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
    'Fresh Potatoes': 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400',
    'Organic Onions': 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400',
    'Fresh Carrots': 'https://images.unsplash.com/photo-1447175008436-054170c2e979?w=400',
    'Green Broccoli': 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
    'Fresh Spinach': 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
    'Organic Cauliflower': 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=400',
    'Fresh Capsicum': 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400'
  };
  
  return [imageMap[name] || `https://picsum.photos/id/${100 + index}/400/300`];
};

export const getFallbackProducts = () => {
  return [
    {
      id: 'fallback1',
      name: 'Organic Red Apples',
      price: 180,
      originalPrice: 220,
      stock: 50,
      category: 'Fruits',
      unit: 'kg',
      description: 'Fresh organic apples from Himachal Pradesh. Naturally grown without pesticides. Rich in antioxidants and fiber. Crisp, sweet, and juicy.',
      certifications: ['USDA Organic', 'India Organic'],
      images: ['https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400'],
      brandName: 'Fresh Farms',
      isVerified: true,
      rating: 4.5,
      reviewCount: 128,
      organicPractices: 'Grown using natural farming methods'
    },
    {
      id: 'fallback2',
      name: 'Fresh Organic Bananas',
      price: 60,
      originalPrice: 80,
      stock: 100,
      category: 'Fruits',
      unit: 'dozen',
      description: 'Sweet and ripe organic bananas. Rich in potassium and natural energy. Perfect for smoothies and healthy snacks.',
      certifications: ['India Organic'],
      images: ['https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400'],
      brandName: 'Green Harvest',
      isVerified: true,
      rating: 4.7,
      reviewCount: 245
    },
    {
      id: 'fallback3',
      name: 'Farm Fresh Carrots',
      price: 50,
      originalPrice: 70,
      stock: 75,
      category: 'Vegetables',
      unit: 'kg',
      description: 'Crunchy and sweet organic carrots. Rich in beta-carotene and vitamins. Perfect for salads, juices, and cooking.',
      certifications: ['USDA Organic'],
      images: ['https://images.unsplash.com/photo-1447175008436-054170c2e979?w=400'],
      brandName: 'Nature\'s Basket',
      isVerified: true,
      rating: 4.6,
      reviewCount: 189
    },
    {
      id: 'fallback4',
      name: 'Fresh Organic Spinach',
      price: 40,
      originalPrice: 60,
      stock: 40,
      category: 'Vegetables',
      unit: 'bundle',
      description: 'Fresh spinach leaves grown without any chemical fertilizers. Packed with iron, vitamins, and minerals.',
      certifications: ['India Organic'],
      images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400'],
      brandName: 'Fresh Farms',
      isVerified: true,
      rating: 4.8,
      reviewCount: 167
    },
    {
      id: 'fallback5',
      name: 'Sweet Oranges',
      price: 120,
      originalPrice: 150,
      stock: 60,
      category: 'Fruits',
      unit: 'kg',
      description: 'Juicy and sweet organic oranges. High in Vitamin C. Perfect for fresh juice or healthy snacks.',
      certifications: ['USDA Organic'],
      images: ['https://images.unsplash.com/photo-1547514701-42782101795e?w=400'],
      brandName: 'Organic Valley',
      isVerified: true,
      rating: 4.9,
      reviewCount: 312
    },
    {
      id: 'fallback6',
      name: 'Green Broccoli',
      price: 80,
      originalPrice: 100,
      stock: 45,
      category: 'Vegetables',
      unit: 'kg',
      description: 'Fresh organic broccoli. Rich in fiber, vitamins, and antioxidants. Perfect for stir-fries and healthy meals.',
      certifications: ['USDA Organic', 'Non-GMO'],
      images: ['https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400'],
      brandName: 'Green Harvest',
      isVerified: true,
      rating: 4.7,
      reviewCount: 156
    },
    {
      id: 'fallback7',
      name: 'Fresh Tomatoes',
      price: 40,
      originalPrice: 55,
      stock: 80,
      category: 'Vegetables',
      unit: 'kg',
      description: 'Farm-fresh organic tomatoes. Perfect for salads, sauces, and cooking. Naturally ripened on the vine.',
      certifications: ['India Organic'],
      images: ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400'],
      brandName: 'Fresh Farms',
      isVerified: true,
      rating: 4.5,
      reviewCount: 234
    },
    {
      id: 'fallback8',
      name: 'Organic Grapes',
      price: 150,
      originalPrice: 180,
      stock: 35,
      category: 'Fruits',
      unit: 'kg',
      description: 'Sweet and seedless organic grapes. Perfect for snacking, fruit salads, or making fresh juice.',
      certifications: ['USDA Organic'],
      images: ['https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400'],
      brandName: 'Nature\'s Basket',
      isVerified: true,
      rating: 4.8,
      reviewCount: 198
    }
  ];
};

export const fetchInitialProducts = async () => {
  try {
    // First try to get fresh fruits & vegetables
    const freshProducts = await fetchFreshProducts();
    if (freshProducts.length > 0) {
      localStorage.setItem('freshmenta_products', JSON.stringify(freshProducts));
      return freshProducts;
    }
    
    // Fallback to dummy products filtered for fruits/veggies
    const apiProducts = await fetchDummyProducts();
    if (apiProducts.length > 0) {
      localStorage.setItem('freshmenta_products', JSON.stringify(apiProducts));
      return apiProducts;
    }
  } catch (error) {
    console.error('API fetch failed:', error);
  }
  
  const cached = localStorage.getItem('freshmenta_products');
  if (cached) {
    return JSON.parse(cached);
  }
  
  return getFallbackProducts();
};