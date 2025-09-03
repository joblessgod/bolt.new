import React from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import FeaturedProducts from './components/FeaturedProducts';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <HeroSection />
          <CategorySection />
          <FeaturedProducts />
          <ProductGrid />
        </main>
        <Footer />
        <LiveChat />
      </div>
    </AppProvider>
  );
}

export default App;