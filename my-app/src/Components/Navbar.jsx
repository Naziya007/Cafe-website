// components/Navbar.js - Updated with Cart Icon
import React, { useState } from 'react';
import { Coffee, Menu, X, ShoppingCart } from 'lucide-react';

const Navbar = ({ cartItems, cartTotal, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
    // { name: 'Order Online', href: '#order', isHighlighted: true },
  ];

  // Calculate total items in cart
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-amber-700" />
            <span className="text-2xl font-bold text-amber-900">MY PMS</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  item.isHighlighted
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                }`}
              >
                {item.name}
              </a>
            ))}
            
            {/* Cart Icon for Desktop */}
            <div className="relative ml-4">
              <button 
                onClick={onCartClick}
                className="relative p-2 rounded-md text-gray-700 hover:text-amber-700 hover:bg-amber-50 transition-all duration-300"
              >
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>
              
              {/* Cart Total Preview */}
              {cartTotal > 0 && (
                <div className="absolute top-full right-0 mt-1 bg-white shadow-lg rounded-lg p-2 min-w-32 text-sm hidden group-hover:block">
                  <div className="text-gray-600">Total: <span className="font-bold text-amber-700">${cartTotal.toFixed(2)}</span></div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu and cart */}
          <div className="flex items-center space-x-4 md:hidden">
            {/* Cart Icon for Mobile */}
            <div className="relative">
              <button 
                onClick={onCartClick}
                className="relative p-2 rounded-md text-gray-700 hover:text-amber-700 hover:bg-amber-50 transition-all duration-300"
              >
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>
            </div>
            
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-amber-700 hover:bg-amber-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3 pt-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-3 rounded-md text-base font-medium ${
                    item.isHighlighted
                      ? 'bg-amber-600 text-white'
                      : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;