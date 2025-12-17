// components/MenuSection.js - Menu Section Component
import React, { useState } from 'react';
import { Coffee, Cake, Croissant, Coffee as Tea, Filter, Star, ShoppingCart, Plus, Minus } from 'lucide-react';


const MenuSection = ({ addToCart, cartItems }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [quantities, setQuantities] = useState({});

  const menuCategories = [
    { id: 'all', name: 'All Items', icon: <Filter className="h-5 w-5" /> },
    { id: 'coffee', name: 'Coffee', icon: <Coffee className="h-5 w-5" /> },
    { id: 'tea', name: 'Tea', icon: <Tea className="h-5 w-5" /> },
    { id: 'pastries', name: 'Pastries', icon: <Croissant className="h-5 w-5" /> },
    { id: 'desserts', name: 'Desserts', icon: <Cake className="h-5 w-5" /> },
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Espresso',
      description: 'Strong and bold, our signature espresso made with premium beans',
      price: 3.50,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2067&q=80',
      featured: true,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Cappuccino',
      description: 'Perfect balance of espresso, steamed milk, and microfoam',
      price: 4.75,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2086&q=80',
      featured: false,
      rating: 4.6
    },
    {
      id: 3,
      name: 'Vanilla Latte',
      description: 'Smooth espresso with vanilla syrup and steamed milk',
      price: 5.25,
      category: 'coffee',
      image: 'https://plus.unsplash.com/premium_photo-1669374537636-518629de3b85?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      featured: true,
      rating: 4.9
    },
    {
      id: 4,
      name: 'Cold Brew',
      description: 'Slow-steeped for 18 hours for a smooth, rich flavor',
      price: 4.50,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      featured: false,
      rating: 4.7
    },
    {
      id: 5,
      name: 'Green Tea',
      description: 'Premium Japanese green tea with subtle grassy notes',
      price: 3.75,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      featured: false,
      rating: 4.5
    },
    {
      id: 6,
      name: 'Chai Latte',
      description: 'Spiced black tea with steamed milk and honey',
      price: 4.95,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      featured: true,
      rating: 4.8
    },
    {
      id: 7,
      name: 'Croissant',
      description: 'Freshly baked buttery croissant, flaky and golden',
      price: 3.25,
      category: 'pastries',
      image: 'https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?q=80&w=1155&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      featured: false,
      rating: 4.7
    },
    {
      id: 8,
      name: 'Chocolate Chip Cookie',
      description: 'Soft-baked cookie with premium chocolate chunks',
      price: 2.75,
      category: 'pastries',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
      featured: false,
      rating: 4.6
    },
    {
      id: 9,
      name: 'Cheesecake',
      description: 'New York style cheesecake with berry compote',
      price: 6.95,
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2065&q=80',
      featured: true,
      rating: 4.9
    },
    {
      id: 10,
      name: 'Tiramisu',
      description: 'Classic Italian dessert with coffee-soaked ladyfingers',
      price: 7.25,
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1708175313814-679cb8e90d2e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      featured: false,
      rating: 4.8
    },
    {
      id: 11,
      name: 'Matcha Latte',
      description: 'Ceremonial grade matcha with steamed oat milk',
      price: 5.75,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1723763302234-b2c8c9fa7c0d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      featured: true,
      rating: 4.7
    },
    {
      id: 12,
      name: 'Avocado Toast',
      description: 'Sourdough toast with smashed avocado and spices',
      price: 8.50,
      category: 'pastries',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2025&q=80',
      featured: false,
      rating: 4.5
    },
  ];

   const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleQuantityChange = (itemId, change) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const handleAddToCart = (item) => {
    const quantity = quantities[item.id] || 1;
    if (quantity > 0) {
      addToCart(item, quantity);
      // Show success notification
      setQuantities(prev => ({ ...prev, [item.id]: 0 }));
    }
  };

  // Check if item is in cart to show current quantity
  const getItemCartQuantity = (itemId) => {
    const cartItem = cartItems.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
            <Coffee className="h-8 w-8 text-amber-700" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Our Delicious Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Carefully crafted beverages and fresh baked goods made with love
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {menuCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-5 py-3 rounded-full transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-amber-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-700 border border-amber-100'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => {
            const cartQuantity = getItemCartQuantity(item.id);
            const currentQuantity = quantities[item.id] || 0;
            
            return (
              <div 
                key={item.id} 
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border ${
                  item.featured ? 'border-amber-300 border-2' : 'border-amber-100'
                }`}
              >
                {/* Item Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {item.featured && (
                    <div className="absolute top-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-amber-700 font-bold flex items-center">
                    <Star className="h-3 w-3 mr-1 fill-amber-500" />
                    {item.rating}
                  </div>
                  
                  {/* Show in-cart badge */}
                  {cartQuantity > 0 && (
                    <div className="absolute bottom-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {cartQuantity} in cart
                    </div>
                  )}
                </div>

                {/* Item Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <span className="text-2xl font-bold text-amber-700">${item.price.toFixed(2)}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{item.description}</p>
                  
                  <div className="flex justify-between items-center">
                    {/* Quantity Selector */}
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleQuantityChange(item.id, -1)}
                        className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition-colors"
                        disabled={currentQuantity === 0}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-800">
                        {currentQuantity}
                      </span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, 1)}
                        className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center hover:bg-amber-700 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Add to Cart Button */}
                    <button 
                      onClick={() => handleAddToCart(item)}
                      disabled={currentQuantity === 0}
                      className={`flex items-center font-bold py-3 px-6 rounded-lg transition-all duration-300 ${
                        currentQuantity === 0
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-amber-600 hover:bg-amber-700 text-white'
                      }`}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {currentQuantity === 0 ? 'Select Qty' : `Add ${currentQuantity} to Cart`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Special Offer Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-700 to-amber-900 rounded-3xl p-8 md:p-10 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-3xl font-bold mb-3">Daily Special</h3>
              <p className="text-amber-100 mb-4">
                Get 20% off any pastry with purchase of a coffee. Available until 11 AM.
              </p>
              <div className="inline-block bg-white text-amber-800 font-bold py-2 px-6 rounded-full">
                CODE: MORNING20
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full animate-pulse"></div>
                <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                  <Cake className="h-20 w-20 text-amber-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;