import React from 'react';
import { Target, Users, Heart } from 'lucide-react';

const AboutUs = () => (
  <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 space-y-24">
    <section className="max-w-3xl mx-auto text-center space-y-8">
      <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-900">Elevating the Foundation of Your Work</h1>
      <p className="text-xl text-slate-500 leading-relaxed font-light">Planorum was born from a simple realization: your desk is the canvas of your productivity, and every canvas needs a perfect foundation.</p>
    </section>
    <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 text-center space-y-6">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
          <Target size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
        <p className="text-slate-500 leading-relaxed">To provide professionals and enthusiasts with premium, durable surfaces that harmonize aesthetic beauty with technical precision.</p>
      </div>
      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
          <Users size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Our Community</h3>
        <p className="text-slate-500 leading-relaxed">We serve a global community of developers, designers, gamers, and writers who believe their environment shapes their output.</p>
      </div>
      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 text-center space-y-6">
        <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mx-auto">
          <Heart size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Our Quality</h3>
        <p className="text-slate-500 leading-relaxed">Every Planorum mat undergoes rigorous testing for surface friction, edge durability, and print fidelity before it reaches your door.</p>
      </div>
    </section>
    <section className="relative h-[60vh] rounded-[4rem] overflow-hidden">
      <img src={"https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2000"} className="w-full h-full object-cover" alt="Office space" />
      <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center p-8">
        <div className="max-w-2xl text-center text-white space-y-6">
          <h2 className="text-4xl font-serif font-bold">Based in Dallas, Shipping Globally</h2>
          <p className="text-lg text-slate-100 opacity-90">From our headquarters in Texas, we manage the design and logistics of every single mat, ensuring a standard of quality that big-box retailers simply cannot match.</p>
        </div>
      </div>
    </section>
  </div>
);

export default AboutUs;
