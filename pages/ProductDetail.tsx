import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Truck, RefreshCcw, Shield } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

const ProductDetail = ({
  onAddToCart
}: { onAddToCart: (product: Product) => void }) => {
  const {
      id
    } = useParams(),
    navigate = useNavigate(),
    [quantity, setQuantity] = useState(1),
    [selectedSize, setSelectedSize] = useState("Standard (900x400mm)"),
    product = PRODUCTS.find(p => p.id === id);
  if (!product) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
      <h2 className="text-3xl font-serif font-bold text-slate-900">Product Not Found</h2>
      <button onClick={() => navigate("/products")} className="bg-indigo-600 text-white px-8 py-3 rounded-xl">Back to Products</button>
    </div>
  );
  const sizes = ["Standard (900x400mm)", "Compact (700x300mm)", "Extended (1200x600mm)"];
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-slate-100 shadow-xl border border-slate-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-widest">
                {product.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
              {product.name}
            </h1>
            <p className="text-3xl font-bold text-indigo-600">
              $
              {product.price}
            </p>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            {product.description}
          </p>
          <div className="space-y-4 pt-4">
            <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Select Size</label>
            <div className="flex flex-wrap gap-3">
              {sizes.map(p => (
                <button key={p} onClick={() => setSelectedSize(p)} className={`px-6 py-3 rounded-xl border-2 text-sm font-medium transition-all ${selectedSize === p ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md" : "border-slate-100 text-slate-500 hover:border-slate-300"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center border-2 border-slate-100 rounded-xl px-4 py-2 bg-slate-50">
              <button onClick={() => setQuantity(p => Math.max(1, p - 1))} className="p-2 text-slate-400 hover:text-slate-900">
                <Minus size={20} />
              </button>
              <span className="w-12 text-center font-bold text-lg">
                {quantity}
              </span>
              <button onClick={() => setQuantity(p => p + 1)} className="p-2 text-slate-400 hover:text-slate-900">
                <Plus size={20} />
              </button>
            </div>
            <button onClick={() => {
  for (let p = 0; p < quantity; p++) onAddToCart(product);
}} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-[0.98]">
              <ShoppingBag size={20} />
              <span>
                Add to Cart • $
                {(product.price * quantity).toFixed(2)}
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-100">
            <div className="flex items-center space-x-3 text-slate-500">
              <div className="p-2 bg-slate-50 rounded-lg">
                <Truck size={18} />
              </div>
              <span className="text-xs font-medium">Fast Global Shipping</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-500">
              <div className="p-2 bg-slate-50 rounded-lg">
                <RefreshCcw size={18} />
              </div>
              <span className="text-xs font-medium">30-Day Easy Returns</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-500">
              <div className="p-2 bg-slate-50 rounded-lg">
                <Shield size={18} />
              </div>
              <span className="text-xs font-medium">Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            {"Material & Construction"}
          </h2>
          <div className="space-y-4">
            <p className="text-slate-600">Our desk mats are built for enthusiasts. The top surface is a custom-engineered micro-woven textile that balances friction for control and speed for swift mouse movements.</p>
            <ul className="space-y-3 text-sm text-slate-500">
              <li className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                <span>Water-resistant coating for easy spills cleanup</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                <span>Anti-fray stitched edges for long-term durability</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                <span>4mm thickness for optimal wrist support</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                <span>Natural open-cell rubber base for zero-slip desk grip</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="bg-slate-50 p-8 rounded-3xl space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Why Planorum?</h2>
          <p className="text-slate-600">We don't just sell mats; we provide the center-piece for your productivity. Every design is printed using high-fidelity dye-sublimation, ensuring colors remain vibrant and resistant to fading even after years of heavy use.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
