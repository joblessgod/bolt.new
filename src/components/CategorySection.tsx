import React from 'react';
import { Laptop, Shirt, Watch, Home, Gamepad2, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';

const categories = [
  {
    name: 'Electronics',
    icon: Laptop,
    description: 'Latest tech gadgets and devices',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Fashion',
    icon: Shirt,
    description: 'Trendy clothing and accessories',
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
    color: 'from-pink-500 to-rose-500'
  },
  {
    name: 'Wearables',
    icon: Watch,
    description: 'Smart watches and fitness trackers',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    name: 'Furniture',
    icon: Home,
    description: 'Modern home and office furniture',
    image: 'https://images.pexels.com/photos/586958/pexels-photo-586958.jpeg',
    color: 'from-green-500 to-emerald-500'
  },
  {
    name: 'Gaming',
    icon: Gamepad2,
    description: 'Gaming consoles and accessories',
    image: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    name: 'Photography',
    icon: Camera,
    description: 'Professional cameras and lenses',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg',
    color: 'from-gray-500 to-slate-500'
  }
];

export default function CategorySection() {
  const { dispatch } = useApp();

  const handleCategoryClick = (categoryName: string) => {
    dispatch({ type: 'SET_CATEGORY', payload: categoryName });
    // In a real app, you'd also navigate to the products page
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of product categories, each carefully curated to meet your needs.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            
            return (
              <button
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                {/* Background Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-80 group-hover:opacity-70 transition-opacity duration-300`} />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300">
                    {category.name}
                  </h3>
                  
                  <p className="text-center text-sm opacity-90 max-w-xs">
                    {category.description}
                  </p>

                  {/* Hover Arrow */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white text-gray-800 rounded-full px-4 py-2 text-sm font-medium">
                      Explore →
                    </div>
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-[-100%] group-hover:translate-x-full"></div>
              </button>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Browse all our products.
          </p>
          <button 
            onClick={() => handleCategoryClick('')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}