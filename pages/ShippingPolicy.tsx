import React from 'react';

const ShippingPolicy = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
    <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-sm border border-slate-100 prose prose-slate max-w-none">
      <h1 className="text-4xl font-serif font-bold text-slate-900 mb-8">Shipping Policy</h1>
      <p className="text-sm text-slate-400 mb-12 italic">Last Updated: January 2026</p>
      <section className="space-y-6 text-slate-600">
        <h2 className="text-2xl font-bold text-slate-900">1. Processing Times</h2>
        <p>All orders are processed within 2-4 business days. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days.</p>
        <h2 className="text-2xl font-bold text-slate-900">
          {"2. Shipping Rates & Estimates"}
        </h2>
        <p>Shipping charges for your order will be calculated and displayed at checkout. We offer flat-rate standard shipping and expedited options for select regions.</p>
        <h2 className="text-2xl font-bold text-slate-900">3. International Shipping</h2>
        <p>We ship to most countries worldwide. Please note that international shipments may be subject to import duties and taxes (including VAT), which are incurred once a shipment reaches your destination country. PLANORUM LLC is not responsible for these charges if they are applied and are your responsibility as the customer.</p>
        <h2 className="text-2xl font-bold text-slate-900">4. Tracking Your Order</h2>
        <p>You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>
        <h2 className="text-2xl font-bold text-slate-900">5. Delivery Delays</h2>
        <p>While we strive to meet all delivery estimates, occasional delays may occur due to carrier issues or weather conditions. We appreciate your patience in these rare instances.</p>
      </section>
    </div>
  </div>
);

export default ShippingPolicy;
