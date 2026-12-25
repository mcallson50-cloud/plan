import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Funnel, ChevronDown, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

const ProductList = ({
  onAddToCart
}: { onAddToCart: (product: Product) => void }) => {
  const [activeCategory, setActiveCategory] = useState("All"),
    categories = ["All", "Minimalist", "Gaming", "Colors"],
    filteredProducts = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(item => item.category === activeCategory);
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24 space-y-12">
      <div className="space-y-4 pt-12">
        <h1 className="text-4xl font-serif font-bold text-slate-900">Explore Collection</h1>
        <p className="text-slate-500 max-w-2xl">Browse our carefully curated range of desk mats, engineered for both aesthetic beauty and functional durability.</p>
      </div>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b pb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map(item => (
            <button key={item} onClick={() => setActiveCategory(item)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === item ? "bg-slate-900 text-white shadow-lg" : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            <Funnel size={16} />
            <span>Filters</span>
          </button>
          <button className="flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            <span>Sort by: Popularity</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProducts.map(item => (
          <div key={item.id} className="group flex flex-col space-y-4">
            <Link to={`/product/${item.id}`} className="relative aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-500 block">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">View Details</span>
              </div>
            </Link>
            <div className="px-1 flex flex-col space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.name}
                  </h3>
                </div>
                <p className="text-xl font-bold text-indigo-600">
                  $
                  {item.price}
                </p>
              </div>
              <button onClick={(e: React.FormEvent) => {
  e.preventDefault(), onAddToCart(item);
}} className="w-full mt-2 flex items-center justify-center space-x-2 bg-slate-50 hover:bg-indigo-600 hover:text-white text-slate-600 py-3 rounded-xl font-bold transition-all">
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
