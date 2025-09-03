import React from 'react';
import { Filter, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { categories, brands } from '../data/products';

interface ProductFiltersProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductFilters({ isOpen, onClose }: ProductFiltersProps) {
  const { state, dispatch } = useApp();

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low-high', label: 'Price: Low to High' },
    { value: 'price-high-low', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest' }
  ];

  const handlePriceRangeChange = (value: string, isMax: boolean) => {
    const numValue = parseInt(value) || 0;
    const newRange: [number, number] = isMax 
      ? [state.priceRange[0], numValue]
      : [numValue, state.priceRange[1]];
    dispatch({ type: 'SET_PRICE_RANGE', payload: newRange });
  };

  const clearFilters = () => {
    dispatch({ type: 'SET_CATEGORY', payload: '' });
    dispatch({ type: 'SET_BRAND', payload: '' });
    dispatch({ type: 'SET_PRICE_RANGE', payload: [0, 1000] });
    dispatch({ type: 'SET_SORT_BY', payload: 'featured' });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Filters Panel */}
      <div className={`fixed lg:relative lg:translate-x-0 top-0 right-0 h-full w-80 bg-white shadow-xl z-0 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } lg:w-64 lg:shadow-none lg:border-r lg:border-gray-200`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-800">Filters</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear All
            </button>
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters Content */}
        <div className="p-4 space-y-6 overflow-y-auto h-full pb-20">
          
          {/* Sort By */}
          <div>
            <h3 className="font-medium text-gray-800 mb-3">Sort By</h3>
            <select
              value={state.sortBy}
              onChange={(e) => dispatch({ type: 'SET_SORT_BY', payload: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="font-medium text-gray-800 mb-3">Categories</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  checked={state.selectedCategory === ''}
                  onChange={() => dispatch({ type: 'SET_CATEGORY', payload: '' })}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">All Categories</span>
              </label>
              {categories.map(category => (
                <label key={category} className="flex items-center">
                  <input
                    type="radio"
                    name="category"
                    checked={state.selectedCategory === category}
                    onChange={() => dispatch({ type: 'SET_CATEGORY', payload: category })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div>
            <h3 className="font-medium text-gray-800 mb-3">Brands</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="brand"
                  checked={state.selectedBrand === ''}
                  onChange={() => dispatch({ type: 'SET_BRAND', payload: '' })}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">All Brands</span>
              </label>
              {brands.map(brand => (
                <label key={brand} className="flex items-center">
                  <input
                    type="radio"
                    name="brand"
                    checked={state.selectedBrand === brand}
                    onChange={() => dispatch({ type: 'SET_BRAND', payload: brand })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-medium text-gray-800 mb-3">Price Range</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={state.priceRange[0]}
                  onChange={(e) => handlePriceRangeChange(e.target.value, false)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="text-gray-500">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={state.priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(e.target.value, true)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              {/* Price Range Slider */}
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={state.priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(e.target.value, true)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$0</span>
                  <span>$1000+</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}