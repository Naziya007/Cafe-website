// components/CartSidebar.js - Cart Sidebar Component
import React, { useState } from 'react';
import { X, ShoppingCart, Trash2, Plus, Minus, Package, CreditCard, Coffee } from 'lucide-react';

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  cartTotal, 
  updateQuantity, 
  removeFromCart, 
  clearCart 
}) => {
  const [isCheckout, setIsCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle order placement
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a backend
    console.log('Order placed:', { customerInfo, cartItems, cartTotal });
    
    // Show success message
    setOrderPlaced(true);
    
    // In a real app, you would clear the cart after successful payment
    // For demo, we'll clear after 3 seconds
    setTimeout(() => {
      clearCart();
      setIsCheckout(false);
      setOrderPlaced(false);
      onClose();
    }, 3000);
  };

  // Calculate delivery estimate
  const deliveryEstimate = cartItems.length > 0 ? "30-45 minutes" : "";

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Cart Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div className="flex items-center">
            <ShoppingCart className="h-6 w-6 text-amber-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Your Order</h2>
            {cartItems.length > 0 && (
              <span className="ml-3 bg-amber-100 text-amber-800 text-sm font-bold px-3 py-1 rounded-full">
                {cartItems.reduce((total, item) => total + item.quantity, 0)} items
              </span>
            )}
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="h-full flex flex-col">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-6">
                  <Coffee className="h-12 w-12 text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-6">Add some delicious items from our menu</p>
                <button 
                  onClick={onClose}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                {/* Order Summary */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-4">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-amber-50 rounded-lg">
                        <div className="flex-1">
                          <div className="flex justify-between mb-2">
                            <h4 className="font-bold text-gray-900">{item.name}</h4>
                            <span className="font-bold text-amber-700">${item.totalPrice.toFixed(2)}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 rounded-full bg-white border border-amber-200 text-amber-700 flex items-center justify-center hover:bg-amber-50"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="font-bold text-gray-800 w-8 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center hover:bg-amber-700"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clear Cart Button */}
                <button 
                  onClick={clearCart}
                  className="w-full py-3 text-gray-500 hover:text-red-500 border border-gray-300 rounded-lg hover:border-red-300 transition-colors mb-6"
                >
                  Clear All Items
                </button>
              </>
            )}
          </div>

          {/* Checkout Section */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-6">
              {!isCheckout ? (
                <>
                  {/* Order Total */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-bold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Delivery Fee</span>
                      <span className="font-bold">$2.99</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-bold">${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                      <span className="text-lg font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-amber-700">
                        ${(cartTotal + 2.99 + (cartTotal * 0.08)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center text-blue-700 mb-2">
                      <Package className="h-5 w-5 mr-2" />
                      <span className="font-bold">Delivery Estimate</span>
                    </div>
                    <p className="text-blue-600 text-sm">{deliveryEstimate}</p>
                  </div>

                  {/* Proceed to Checkout Button */}
                  <button 
                    onClick={() => setIsCheckout(true)}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Proceed to Checkout
                  </button>
                </>
              ) : (
                <>
                  {/* Checkout Form */}
                  {!orderPlaced ? (
                    <form onSubmit={handlePlaceOrder}>
                      <h3 className="text-lg font-bold text-gray-900 mb-6">Delivery Information</h3>
                      
                      <div className="space-y-4 mb-8">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={customerInfo.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                            placeholder="John Doe"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={customerInfo.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                            placeholder="john@example.com"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={customerInfo.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                            placeholder="(123) 456-7890"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Delivery Address *
                          </label>
                          <textarea
                            name="address"
                            value={customerInfo.address}
                            onChange={handleInputChange}
                            required
                            rows="3"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition resize-none"
                            placeholder="123 Coffee Street, Apt 4B, City, State 12345"
                          />
                        </div>
                      </div>

                      <div className="flex space-x-4">
                        <button 
                          type="button"
                          onClick={() => setIsCheckout(false)}
                          className="flex-1 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Back to Cart
                        </button>
                        <button 
                          type="submit"
                          className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition-colors"
                        >
                          Place Order
                        </button>
                      </div>
                    </form>
                  ) : (
                    // Order Confirmation
                    <div className="text-center py-8">
                      <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
                        <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h3>
                      <p className="text-gray-600 mb-6">
                        Your order has been placed successfully. You'll receive a confirmation email shortly.
                      </p>
                      <div className="bg-amber-50 p-4 rounded-lg mb-6">
                        <p className="text-amber-800 font-bold">Order #: {(Date.now() % 1000000).toString()}</p>
                        <p className="text-amber-600 text-sm">Estimated Delivery: {deliveryEstimate}</p>
                      </div>
                      <button 
                        onClick={() => {
                          setOrderPlaced(false);
                          setIsCheckout(false);
                          onClose();
                        }}
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition-colors"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;