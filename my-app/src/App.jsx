// App.js - Updated with Cart State Management
import React, { useState } from 'react';
import Navbar from './Components/Navbar';
import HeroSection from './Components/HeroSection';
import AboutSection from './Components/AboutSection';
import MenuSection from './Components/MenuSection';
import CartSidebar from './Components/CartSidbar';
import ContactSection from './Components/ContactSection';
import Footer from "./Components/Footer"

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Function to add item to cart
  const addToCart = (item, quantity) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(cartItem => cartItem.id === item.id);
      
      if (existingItemIndex !== -1) {
        // Item already in cart, update quantity
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
          totalPrice: (updatedItems[existingItemIndex].quantity + quantity) * item.price
        };
        return updatedItems;
      } else {
        // New item to cart
        const newItem = {
          ...item,
          quantity: quantity,
          totalPrice: item.price * quantity
        };
        return [...prevItems, newItem];
      }
    });
    
    // Open cart sidebar when adding an item
    setIsCartOpen(true);
  };

  // Function to remove item from cart
  const removeFromCart = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // Function to update item quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId 
          ? { 
              ...item, 
              quantity: newQuantity, 
              totalPrice: newQuantity * item.price 
            }
          : item
      )
    );
  };

  // Function to clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate cart total
  const cartTotal = cartItems.reduce((total, item) => total + item.totalPrice, 0);

  return (
    <div className="font-sans bg-amber-50">
      <Navbar 
        cartItems={cartItems} 
        cartTotal={cartTotal}
        onCartClick={() => setIsCartOpen(true)}
      />
      <HeroSection />
      <AboutSection />
      <MenuSection 
        addToCart={addToCart}
        cartItems={cartItems}
      />
      
      {/* Cart Sidebar */}
      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        cartTotal={cartTotal}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
      
     <ContactSection/>
     <Footer/>
    </div>
  );
}

export default App;
