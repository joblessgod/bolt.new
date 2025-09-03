import React from 'react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <Star className="w-4 h-4 text-yellow-300 fill-current" />
                <span>Rated #1 Ecommerce Platform</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Discover Amazing Products at 
                <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent"> Unbeatable Prices</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                Shop from thousands of premium products with free shipping, secure checkout, and our satisfaction guarantee.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 py-6">
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-2">
                  <Truck className="w-8 h-8" />
                </div>
                <div className="text-sm font-medium">Free Shipping</div>
                <div className="text-xs text-blue-200">On orders $99+</div>
              </div>
              
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-8 h-8" />
                </div>
                <div className="text-sm font-medium">Secure Checkout</div>
                <div className="text-xs text-blue-200">256-bit SSL</div>
              </div>
              
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-2">
                  <Star className="w-8 h-8" />
                </div>
                <div className="text-sm font-medium">Top Rated</div>
                <div className="text-xs text-blue-200">4.9/5 Stars</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2 group">
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 transform hover:scale-105">
                Explore Categories
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-8 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm text-blue-200">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm text-blue-200">Products</div>
              </div>
              <div>
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-sm text-blue-200">Uptime</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg"
                alt="Premium shopping experience"
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                loading="eager"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute top-10 -left-10 bg-white rounded-lg p-4 shadow-xl transform -rotate-12 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-gray-800">50% Off Sale</span>
              </div>
            </div>
            
            <div className="absolute bottom-10 -right-10 bg-white rounded-lg p-4 shadow-xl transform rotate-12 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium text-gray-800">Premium Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}