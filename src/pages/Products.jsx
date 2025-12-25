// In Products.jsx
import React, { useState, useMemo } from 'react';
import { products, brands, categories } from '../utils/data';
import { FaStar, FaRegStar, FaStarHalfAlt, FaShoppingCart, FaHeart, FaEye } from 'react-icons/fa';
import SideBar from '../components/SideBar';

const Products = () => {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredProducts = useMemo(() => {
    // Early return if no filters are applied
    if (selectedBrand === 'All' && selectedCategory === 'All' && selectedPrice === 'All') {
      return products;
    }
    
    const filtered = [];
    const productCount = products.length;
    
    // Process products in chunks to avoid blocking the main thread
    const chunkSize = 1000;
    for (let i = 0; i < productCount; i += chunkSize) {
      const chunk = products.slice(i, i + chunkSize);
      for (const product of chunk) {
        // Skip if brand doesn't match
        if (selectedBrand !== 'All' && product.brand !== selectedBrand) continue;
        
        // Skip if category doesn't match
        if (selectedCategory !== 'All' && product.category !== selectedCategory) continue;
        
        // Check price range
        if (selectedPrice !== 'All') {
          const [min, max] = selectedPrice.split('-').map(Number);
          if (selectedPrice.endsWith('-')) {
            // Handle 'Over ₹10,000' case
            if (product.price < min) continue;
          } else if (max) {
            // Handle range like '1000-5000'
            if (product.price < min || product.price > max) continue;
          } else if (product.price > min) {
            // Handle single value case (not currently used in our options)
            continue;
          }
        }
        
        filtered.push(product);
      }
    }
    
    return filtered;
  }, [products, selectedBrand, selectedCategory, selectedPrice]);

  const sortedProducts = useMemo(() => 
    [...filteredProducts].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'featured') return b.featured - a.featured;
      return 0;
    }),
    [filteredProducts, sortBy]
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-500" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-500" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-500" />);
      }
    }
    return stars;
  };

  return (
    <div className='flex min-h-screen bg-[#0b0f1a] text-white'>
      <SideBar />
      <div className="flex-1 lg:ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold mb-1">Products</h1>
          <p className="text-gray-400 text-sm">Browse and filter products ({filteredProducts.length} products)</p>
        </div>

        <div className="bg-[#111827]/80 border border-slate-800 rounded-xl p-6 mb-10">
          <h2 className="text-lg font-medium mb-6">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="All">All Brands</option>
                {[...new Set(products.map(p => p.brand))].map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="All">All Categories</option>
                {[...new Set(products.map(p => p.category))].map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Price Range</label>
              <select
                value={selectedPrice}
                onChange={(e) => {
                  setSelectedPrice(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="All">All Prices</option>
                <option value="0-1000">Under ₹1,000</option>
                <option value="1000-5000">₹1,000 - ₹5,000</option>
                <option value="5000-10000">₹5,000 - ₹10,000</option>
                <option value="10000-">Over ₹10,000</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {currentItems.length > 0 ? (
            currentItems.map((product) => (
              <div key={product.id} className="bg-[#111827]/60 border border-slate-800 rounded-xl overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  {/* Company Name */}
                  <div className="absolute top-3 left-3 z-10 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded">
                    {product.brand}
                  </div>
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {!product.inStock && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      Out of Stock
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div className="flex gap-2 w-full">
                      <button className="flex-1 bg-white/90 text-gray-900 py-2 rounded-lg font-medium hover:bg-white transition-colors">
                        <FaShoppingCart className="mx-auto" />
                      </button>
                      <button className="flex-1 bg-white/90 text-gray-900 py-2 rounded-lg font-medium hover:bg-white transition-colors">
                        <FaHeart className="mx-auto" />
                      </button>
                      <button className="flex-1 bg-white/90 text-gray-900 py-2 rounded-lg font-medium hover:bg-white transition-colors">
                        <FaEye className="mx-auto" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex flex-col mb-2">
                    <h3 className="font-medium text-white">{product.name}</h3>
                    <p className="text-sm text-gray-400">{product.category}</p>
                  </div>
                  
                  
                  <div className="mt-4 flex items-center justify-between">
                    
                    <span className="text-xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                    <div className="flex items-center gap-1 px-2 py-1 rounded">
                      <FaStar className="text-yellow-400" />
                      <span className="text-sm font-medium text-white ml-1">{product.rating}</span>
                    </div>
                  </div>

                  <button 
                    className={`mt-4 w-full py-2.5 rounded-lg font-medium transition-colors ${
                      product.inStock
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-4 text-center py-20 border-2 border-dashed border-slate-800 rounded-xl">
              <p className="text-gray-500 italic">No products found matching your criteria.</p>
            </div>
          )}
        </div>

        {filteredProducts.length > itemsPerPage && (
          <div className="mt-8 flex justify-center items-center gap-2">
            <button
              onClick={() => {
                setCurrentPage(prev => Math.max(prev - 1, 1));
                window.scrollTo(0, 0);
              }}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
            >
              Previous
            </button>
            
            {Array.from({ length: Math.min(5, totalPages) }).map((_, index) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = index + 1;
              } else if (currentPage <= 3) {
                pageNumber = index + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + index;
              } else {
                pageNumber = currentPage - 2 + index;
              }

              if (pageNumber > totalPages) return null;

              return (
                <button
                  key={pageNumber}
                  onClick={() => paginate(pageNumber)}
                  className={`w-10 h-10 rounded-lg transition-colors ${
                    currentPage === pageNumber 
                      ? 'bg-blue-600 text-white' 
                      : 'border border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}
            
            <button
              onClick={() => {
                setCurrentPage(prev => {
                  const nextPage = Math.min(prev + 1, totalPages);
                  window.scrollTo(0, 0);
                  return nextPage;
                });
              }}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;