import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    category: 'Electronics',
    subcategory: 'Audio',
    brand: 'AudioTech',
    description: 'Experience unparalleled sound quality with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort padding.',
    features: [
      'Active Noise Cancellation',
      '30-hour battery life',
      'Premium comfort padding',
      'Wireless charging case',
      'Hi-Fi sound quality'
    ],
    images: [
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg',
      'https://images.pexels.com/photos/1649772/pexels-photo-1649772.jpeg'
    ],
    rating: 4.8,
    reviewCount: 1247,
    inStock: true,
    stockQuantity: 45,
    tags: ['wireless', 'noise-cancelling', 'premium', 'audio']
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 299.99,
    category: 'Wearables',
    subcategory: 'Smartwatch',
    brand: 'FitTech',
    description: 'Stay connected and track your health with this advanced smartwatch. Features GPS, heart rate monitoring, and 7-day battery life.',
    features: [
      'GPS tracking',
      'Heart rate monitor',
      '7-day battery life',
      'Water resistant',
      'Sleep tracking'
    ],
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
      'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg'
    ],
    rating: 4.6,
    reviewCount: 892,
    inStock: true,
    stockQuantity: 32,
    tags: ['smartwatch', 'fitness', 'gps', 'health']
  },
  {
    id: '3',
    name: 'Luxury Leather Handbag',
    price: 449.99,
    originalPrice: 599.99,
    category: 'Fashion',
    subcategory: 'Bags',
    brand: 'LuxeCraft',
    description: 'Handcrafted luxury leather handbag made from premium Italian leather. Perfect for both casual and formal occasions.',
    features: [
      'Premium Italian leather',
      'Handcrafted design',
      'Multiple compartments',
      'Adjustable strap',
      'Luxury hardware'
    ],
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      'https://images.pexels.com/photos/1322207/pexels-photo-1322207.jpeg'
    ],
    rating: 4.9,
    reviewCount: 456,
    inStock: true,
    stockQuantity: 18,
    tags: ['luxury', 'leather', 'handbag', 'fashion']
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    price: 799.99,
    category: 'Electronics',
    subcategory: 'Camera',
    brand: 'ProOptics',
    description: 'High-performance telephoto lens for professional photography. Features ultra-sharp optics and weather sealing.',
    features: [
      'Ultra-sharp optics',
      'Weather sealed',
      'Image stabilization',
      'Fast autofocus',
      'Professional grade'
    ],
    images: [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg',
      'https://images.pexels.com/photos/279906/pexels-photo-279906.jpeg'
    ],
    rating: 4.7,
    reviewCount: 324,
    inStock: true,
    stockQuantity: 12,
    tags: ['camera', 'lens', 'photography', 'professional']
  },
  {
    id: '5',
    name: 'Ergonomic Office Chair',
    price: 349.99,
    category: 'Furniture',
    subcategory: 'Office',
    brand: 'ComfortPro',
    description: 'Premium ergonomic office chair designed for all-day comfort. Features lumbar support and breathable mesh.',
    features: [
      'Ergonomic design',
      'Lumbar support',
      'Breathable mesh',
      'Adjustable height',
      '10-year warranty'
    ],
    images: [
      'https://images.pexels.com/photos/586958/pexels-photo-586958.jpeg',
      'https://images.pexels.com/photos/4050287/pexels-photo-4050287.jpeg'
    ],
    rating: 4.5,
    reviewCount: 1089,
    inStock: true,
    stockQuantity: 28,
    tags: ['office', 'chair', 'ergonomic', 'furniture']
  },
  {
    id: '6',
    name: 'Wireless Charging Pad',
    price: 49.99,
    originalPrice: 69.99,
    category: 'Electronics',
    subcategory: 'Accessories',
    brand: 'ChargeTech',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    features: [
      'Fast charging',
      'Qi compatible',
      'LED indicator',
      'Non-slip surface',
      'Compact design'
    ],
    images: [
      'https://images.pexels.com/photos/4526413/pexels-photo-4526413.jpeg',
      'https://images.pexels.com/photos/163100/mobile-phone-charging-the-battery-phone-163100.jpeg'
    ],
    rating: 4.4,
    reviewCount: 2341,
    inStock: true,
    stockQuantity: 156,
    tags: ['wireless', 'charging', 'accessory', 'tech']
  }
];

export const categories = [
  'Electronics',
  'Fashion',
  'Wearables',
  'Furniture',
  'Home & Garden',
  'Sports & Outdoors'
];

export const brands = [
  'AudioTech',
  'FitTech',
  'LuxeCraft',
  'ProOptics',
  'ComfortPro',
  'ChargeTech'
];