import React, { useState } from 'react';
import { Mail, Phone, MapPin, Building2, CircleCheckBig, Send } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false),
    handleSubmit = (e: React.FormEvent) => {
      e.preventDefault(), setSubmitted(true);
    };
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-5xl font-serif font-bold text-slate-900">Get in Touch</h1>
            <p className="text-lg text-slate-500">Have questions about an order? We're here to help.</p>
          </div>
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Email Us</h3>
                <p className="text-slate-500">contact@planorum.com</p>
                <p className="text-xs text-indigo-500 mt-1 font-medium">Response within 24 hours</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Call Us</h3>
                <p className="text-slate-500">+1 (945) 396 0950</p>
                <p className="text-xs text-indigo-500 mt-1 font-medium">Mon-Fri, 9am - 5pm CST</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Mailing Address</h3>
                <p className="text-slate-500 leading-relaxed">
                  PLANORUM LLC
                  <br />
                  7777 FOREST LN STE C-A94
                  <br />
                  DALLAS, TX 75230
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-slate-100 text-slate-600 rounded-2xl">
                <Building2 size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Registered Office</h3>
                <p className="text-slate-500 leading-relaxed">
                  REPUBLIC REGISTERED AGENT LLC
                  <br />
                  5830 E 2nd St Ste 7000
                  <br />
                  Casper, WY 82609
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center animate-bounce-slow">
                <CircleCheckBig size={40} />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-serif font-bold text-slate-900">Message Received!</h2>
                <p className="text-slate-500">Thank you for reaching out. A member of the Planorum team will get back to you shortly.</p>
              </div>
              <button onClick={() => setSubmitted(false)} className="text-indigo-600 font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Name</label>
                  <input required type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Email</label>
                  <input required type="email" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Subject</label>
                <select className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 appearance-none">
                  <option>Order Support</option>
                  <option>Business Inquiry</option>
                  <option>Shipping Question</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Message</label>
                <textarea required rows={5} className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 resize-none" placeholder="Tell us how we can help..." />
              </div>
              <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">
                <Send size={18} />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
