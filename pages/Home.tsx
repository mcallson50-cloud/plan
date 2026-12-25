import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Home = () => {
  const featured = PRODUCTS.slice(0, 3);
  return (
    <div className="space-y-24 pb-24 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed text-slate-900">
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/background.webp" className="w-full h-full object-cover" alt="Premium Desk Setup" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-2xl space-y-8">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1] drop-shadow-xl">
              {"The Foundation of your "}
              <span className="text-indigo-400 italic">Dream Setup</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-100 font-light leading-relaxed drop-shadow-lg">Experience unparalleled precision and comfort with our premium curated collection of professional desk mats.</p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/products" className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-100 transition-all shadow-2xl hover:shadow-white/20">
                <span>Shop Collection</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {[{
          icon: (
            <Shield className="text-indigo-500" />
          ),
          title: "Premium Materials",
          desc: "High-density micro-woven cloth with non-slip natural rubber base."
        }, {
          icon: (
            <Zap className="text-amber-500" />
          ),
          title: "Precision Surfaces",
          desc: "Optimized for both laser and optical gaming mouse sensors."
        }].map((item, index) => (
          <div key={index} className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
            <div className="p-4 bg-slate-50 rounded-2xl">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {item.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>
      <section className="relative h-[60vh] flex items-center overflow-hidden mx-4 md:mx-8 rounded-[3rem] shadow-2xl">
        <div className="absolute inset-0 z-0">
          <img src="/minimalist-background.webp" className="w-full h-full object-cover" alt="Minimalist Background" />
          <div className="absolute inset-0 bg-slate-900/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full text-center text-white space-y-6">
          <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">
            {"Minimalism is the Ultimate "}
            <span className="text-indigo-300">Sophistication</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-100 max-w-2xl mx-auto font-light">Our minimalist collection focuses on clean lines, neutral tones, and premium textures to create a calm, distraction-free workspace.</p>
          <div className="pt-4">
            <Link to="/products" className="inline-flex bg-white text-slate-900 px-10 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all shadow-xl">Shop Collection • $20</Link>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Featured Designs</h2>
            <p className="text-slate-500 max-w-lg">Our community favorites, chosen for their timeless aesthetics and superior performance.</p>
          </div>
          <Link to="/products" className="text-indigo-600 font-bold flex items-center space-x-2 group">
            <span>View All Products</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(item => (
            <Link key={item.id} to={`/product/${item.id}`} className="group bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                  {item.category}
                </div>
              </div>
              <div className="p-6 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <p className="text-lg font-bold text-indigo-600">
                    $
                    {item.price}
                  </p>
                </div>
                <p className="text-sm text-slate-500 line-clamp-1">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
