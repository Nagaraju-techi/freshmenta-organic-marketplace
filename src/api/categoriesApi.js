export const categoriesData = [
  { id: 1, name: 'All', icon: '🌱', color: 'bg-green-100', count: 0 },
  { id: 2, name: 'Fruits', icon: '🍎', color: 'bg-red-100', count: 45 },
  { id: 3, name: 'Vegetables', icon: '🥬', color: 'bg-green-100', count: 58 },
  { id: 4, name: 'Organic', icon: '🌿', color: 'bg-emerald-100', count: 103 },
  { id: 5, name: 'Seasonal', icon: '🌸', color: 'bg-pink-100', count: 32 }
];

// Featured categories with images
export const featuredCategories = [
  { name: 'Fresh Fruits', icon: '🍎', color: 'bg-red-100', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400' },
  { name: 'Green Vegetables', icon: '🥬', color: 'bg-green-100', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400' },
  { name: 'Organic Produce', icon: '🌿', color: 'bg-emerald-100', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400' },
  { name: 'Seasonal Specials', icon: '🌸', color: 'bg-pink-100', image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400' }
];

// Get product suggestions by category
export const getCategorySuggestions = (category) => {
  const suggestions = {
    'Fruits': ['Apples', 'Bananas', 'Oranges', 'Mangoes', 'Grapes', 'Strawberries', 'Pomegranates'],
    'Vegetables': ['Tomatoes', 'Potatoes', 'Onions', 'Carrots', 'Broccoli', 'Spinach', 'Capsicum', 'Cauliflower'],
    'Organic': ['Organic Apples', 'Organic Spinach', 'Organic Carrots', 'Organic Tomatoes'],
    'Seasonal': ['Fresh Mangoes', 'Summer Watermelon', 'Winter Oranges', 'Spring Strawberries']
  };
  
  return suggestions[category] || suggestions['Fruits'];
};