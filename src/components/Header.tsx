import React, { useState } from 'react';
import { Search, ShoppingCart, Heart, User, Menu, X, Star, Shield, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header() {
  const { state, dispatch } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = state.wishlist.length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search functionality would trigger filtering
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Truck className="w-4 h-4" />
              <span>Free shipping on orders over $99</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Secure checkout</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span>Customer Support: 1-800-123-4567</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-blue-600">EliteShop</h1>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="w-full relative">
                <div className={`relative transition-all duration-200 ${isSearchFocused ? 'transform scale-105' : ''}`}>
                  <input
                    type="text"
                    placeholder="Search products, brands, categories..."
                    value={state.searchQuery}
                    onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
              </form>
            </div>

            {/* Navigation Icons */}
            <div className="flex items-center space-x-4">
              {/* User Account */}
              <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200 group">
                <User className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
              </button>

              {/* Wishlist */}
              <button className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200 relative group">
                <Heart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping Cart */}
              <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200 relative group">
                <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-blue-600 rounded-md"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={state.searchQuery}
                onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="hidden md:flex space-x-8 py-4">
              <button 
                onClick={() => dispatch({ type: 'SET_CATEGORY', payload: '' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:underline"
              >
                All Products
              </button>
              <button 
                onClick={() => dispatch({ type: 'SET_CATEGORY', payload: 'Electronics' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:underline"
              >
                Electronics
              </button>
              <button 
                onClick={() => dispatch({ type: 'SET_CATEGORY', payload: 'Fashion' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:underline"
              >
                Fashion
              </button>
              <button 
                onClick={() => dispatch({ type: 'SET_CATEGORY', payload: 'Wearables' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:underline"
              >
                Wearables
              </button>
              <button 
                onClick={() => dispatch({ type: 'SET_CATEGORY', payload: 'Furniture' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:underline"
              >
                Furniture
              </button>
              <div className="flex items-center space-x-2 text-amber-600">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-medium">Sale Items</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-4">
              <button 
                onClick={() => {
                  dispatch({ type: 'SET_CATEGORY', payload: '' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium"
              >
                All Products
              </button>
              <button 
                onClick={() => {
                  dispatch({ type: 'SET_CATEGORY', payload: 'Electronics' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium"
              >
                Electronics
              </button>
              <button 
                onClick={() => {
                  dispatch({ type: 'SET_CATEGORY', payload: 'Fashion' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium"
              >
                Fashion
              </button>
              <button 
                onClick={() => {
                  dispatch({ type: 'SET_CATEGORY', payload: 'Wearables' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium"
              >
                Wearables
              </button>
              <button 
                onClick={() => {
                  dispatch({ type: 'SET_CATEGORY', payload: 'Furniture' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium"
              >
                Furniture
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}