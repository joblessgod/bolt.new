import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, CreditCard, Shield, Truck, RotateCcw } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      
      {/* Trust Badges */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-500 p-2 rounded-lg">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">Free Shipping</div>
                <div className="text-sm text-slate-400">On orders over $99</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-green-500 p-2 rounded-lg">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">Secure Payment</div>
                <div className="text-sm text-slate-400">256-bit SSL encryption</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-orange-500 p-2 rounded-lg">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">30-Day Returns</div>
                <div className="text-sm text-slate-400">Money-back guarantee</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-purple-500 p-2 rounded-lg">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">Flexible Payment</div>
                <div className="text-sm text-slate-400">Multiple options</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h3 className="text-2xl font-bold text-blue-400">EliteShop</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Your premier destination for quality products at unbeatable prices. We're committed to delivering exceptional shopping experiences.
            </p>
            <div className="flex space-x-4">
              <button className="bg-slate-800 hover:bg-blue-500 p-2 rounded-lg transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="bg-slate-800 hover:bg-blue-400 p-2 rounded-lg transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="bg-slate-800 hover:bg-pink-500 p-2 rounded-lg transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="bg-slate-800 hover:bg-red-500 p-2 rounded-lg transition-colors duration-200">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h4>
            <ul className="space-y-2">
              {['About Us', 'Our Story', 'Careers', 'Press', 'Blog', 'Affiliate Program'].map(link => (
                <li key={link}>
                  <button className="text-slate-300 hover:text-white transition-colors duration-200 text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Customer Service</h4>
            <ul className="space-y-2">
              {['Contact Us', 'FAQ', 'Shipping Info', 'Returns & Exchanges', 'Size Guide', 'Track Your Order'].map(link => (
                <li key={link}>
                  <button className="text-slate-300 hover:text-white transition-colors duration-200 text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-slate-300">
                  <p>123 Commerce Street</p>
                  <p>New York, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-300">1-800-123-4567</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-300">support@eliteshop.com</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-medium mb-2">Subscribe to our newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-l-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
                <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-r-lg transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm">
              © 2024 EliteShop. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <button className="text-slate-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </button>
              <button className="text-slate-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </button>
              <button className="text-slate-400 hover:text-white text-sm transition-colors duration-200">
                Cookie Policy
              </button>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-2">
              <span className="text-slate-400 text-sm mr-2">We accept:</span>
              <div className="flex space-x-1">
                {['VISA', 'SRY', 'Khalti', 'PAYPAL', 'Esewa'].map(method => (
                  <div key={method} className="bg-slate-800 px-2 py-1 rounded text-xs text-slate-300">
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}