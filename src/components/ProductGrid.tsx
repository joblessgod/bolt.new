import React, { useState, useMemo } from "react";
import { Filter, Grid, List } from "lucide-react";
import { useApp } from "../context/AppContext";
import { products } from "../data/products";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";
import QuickViewModal from "./QuickViewModal";
import { Product } from "../types";

export default function ProductGrid() {
  const { state } = useApp();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(
        product =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (state.selectedCategory) {
      filtered = filtered.filter(
        product => product.category === state.selectedCategory
      );
    }

    // Filter by brand
    if (state.selectedBrand) {
      filtered = filtered.filter(
        product => product.brand === state.selectedBrand
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      product =>
        product.price >= state.priceRange[0] &&
        product.price <= state.priceRange[1]
    );

    // Sort products
    switch (state.sortBy) {
      case "price-low-high":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high-low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        // For demo, we'll use product ID as a proxy for newest
        filtered.sort((a, b) => b.id.localeCompare(a.id));
        break;
      default:
        // Featured - keep original order or add featured logic
        break;
    }

    return filtered;
  }, [
    state.searchQuery,
    state.selectedCategory,
    state.selectedBrand,
    state.priceRange,
    state.sortBy,
  ]);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block flex-shrink-0">
            <ProductFilters isOpen={true} onClose={() => {}} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {state.selectedCategory
                    ? state.selectedCategory
                    : "All Products"}
                </h1>
                <p className="text-gray-600 mt-1">
                  {filteredProducts.length} products found
                </p>
              </div>

              <div className="flex items-center space-x-4">
                {/* View Mode Toggle */}
                <div className="hidden sm:flex items-center bg-white rounded-lg border border-gray-200 p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-md transition-colors duration-200 ${
                      viewMode === "grid"
                        ? "bg-blue-500 text-white"
                        : "text-gray-500 hover:text-gray-700"
                    }`}>
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-md transition-colors duration-200 ${
                      viewMode === "list"
                        ? "bg-blue-500 text-white"
                        : "text-gray-500 hover:text-gray-700"
                    }`}>
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Filters Button */}
                <button
                  onClick={() => setIsFiltersOpen(true)}
                  className="lg:hidden bg-white border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center space-x-2">
                  <Filter className="w-4 h-4" />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            {/* Active Filters */}
            {(state.selectedCategory ||
              state.selectedBrand ||
              state.searchQuery) && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {state.searchQuery && (
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                      Search: "{state.searchQuery}"
                    </span>
                  )}
                  {state.selectedCategory && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center">
                      Category: {state.selectedCategory}
                    </span>
                  )}
                  {state.selectedBrand && (
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm flex items-center">
                      Brand: {state.selectedBrand}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    : "grid-cols-1"
                }`}>
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={handleQuickView}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-500 text-lg mb-4">
                  No products found
                </div>
                <p className="text-gray-400">
                  Try adjusting your filters or search terms
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <div className="lg:hidden">
        <ProductFilters
          isOpen={isFiltersOpen}
          onClose={() => setIsFiltersOpen(false)}
        />
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={closeQuickView}
        />
      )}
    </div>
  );
}
