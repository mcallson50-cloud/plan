import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleCheckBig, ArrowLeft, Truck, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

const Checkout = ({
  cartItems,
  total
}: { cartItems: CartItem[]; total: number }) => {
  const [isOrdered, setIsOrdered] = useState(false),
    shipping = 5,
    grandTotal = total + shipping,
    handleSubmit = N => {
      N.preventDefault(), setIsOrdered(true);
    };
  return isOrdered ? (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 space-y-8">
      <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center animate-bounce-slow">
        <CircleCheckBig size={48} />
      </div>
      <div className="space-y-4">
        <h1 className="text-4xl font-serif font-bold text-slate-900">Order Confirmed!</h1>
        <p className="text-slate-500 max-w-md mx-auto">Thank you for choosing Planorum. Your premium desk mat is being prepared for shipment. You'll receive a confirmation email shortly.</p>
      </div>
      <Link to="/" className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-slate-800 transition-all">Return to Home</Link>
    </div>
  ) : (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center mb-12">
        <Link to="/products" className="text-slate-400 hover:text-indigo-600 flex items-center space-x-2 transition-colors">
          <ArrowLeft size={20} />
          <span className="font-medium">Continue Shopping</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-12">
          <form onSubmit={handleSubmit} className="space-y-12">
            <section className="space-y-6">
              <div className="flex items-center space-x-3 text-slate-900">
                <Truck className="text-indigo-600" size={24} />
                <h2 className="text-2xl font-serif font-bold">Shipping Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">First Name</label>
                  <input required type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Last Name</label>
                  <input required type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="Doe" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Address</label>
                  <input required type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="123 Productivity St" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">City</label>
                  <input required type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="Dallas" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Postal Code</label>
                  <input required type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="75230" />
                </div>
              </div>
            </section>
            <section className="space-y-6">
              <div className="flex items-center space-x-3 text-slate-900">
                <CreditCard className="text-indigo-600" size={24} />
                <h2 className="text-2xl font-serif font-bold">Payment Details</h2>
              </div>
              <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Card Number</label>
                  <div className="relative">
                    <input required type="text" className="w-full bg-white border border-slate-100 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="0000 0000 0000 0000" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex space-x-2">
                      <div className="w-8 h-5 bg-slate-200 rounded" />
                      <div className="w-8 h-5 bg-slate-200 rounded" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Expiry</label>
                    <input required type="text" className="w-full bg-white border border-slate-100 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">CVC</label>
                    <input required type="text" className="w-full bg-white border border-slate-100 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="123" />
                  </div>
                </div>
              </div>
            </section>
            <button type="submit" className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">
              <Lock size={18} />
              <span>
                Complete Purchase • $
                {grandTotal.toFixed(2)}
              </span>
            </button>
          </form>
        </div>
        <div className="lg:col-span-5">
          <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-slate-100 sticky top-28 space-y-8">
            <h2 className="text-2xl font-serif font-bold text-slate-900">Order Summary</h2>
            <div className="space-y-6 max-h-[40vh] overflow-y-auto pr-2">
              {cartItems.map(N => (
                <div key={N.id} className="flex space-x-4">
                  <div className="w-20 h-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={N.image} alt={N.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900 leading-tight">
                        {N.name}
                      </h4>
                      <p className="font-bold text-indigo-600">
                        $
                        {N.price}
                      </p>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {"Quantity: "}
                      {N.quantity}
                    </p>
                  </div>
                </div>
              ))}
              {cartItems.length === 0 && (
                <p className="text-slate-400 text-sm text-center py-8 italic">Your cart is empty.</p>
              )}
            </div>
            <div className="space-y-4 pt-8 border-t border-slate-100">
              <div className="flex justify-between text-slate-500 text-sm">
                <span>Subtotal</span>
                <span>
                  $
                  {total.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-slate-500 text-sm">
                <span>Shipping</span>
                <span>
                  $
                  {shipping.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-xl font-bold text-slate-900 pt-2">
                <span>Total</span>
                <span>
                  $
                  {grandTotal.toFixed(2)}
                </span>
              </div>
            </div>
            <div className="bg-indigo-50 p-4 rounded-xl flex items-center space-x-3 text-indigo-700">
              <ShieldCheck size={20} />
              <p className="text-xs font-medium">
                {"Safe & secure SSL encrypted checkout"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
