import React from 'react';

const BillingTerms = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
    <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-sm border border-slate-100 prose prose-slate max-w-none">
      <h1 className="text-4xl font-serif font-bold text-slate-900 mb-8">Billing Terms and Conditions</h1>
      <p className="text-sm text-slate-400 mb-12 italic">Last Updated: January 2026</p>
      <section className="space-y-6 text-slate-600">
        <h2 className="text-2xl font-bold text-slate-900">1. Payment Methods</h2>
        <p>PLANORUM LLC accepts major credit cards (Visa, MasterCard, American Express, Discover), PayPal, and Apple Pay. All transactions are processed in USD.</p>
        <h2 className="text-2xl font-bold text-slate-900">2. Transaction Security</h2>
        <p>Your payment security is our priority. We use industry-standard encryption and secure payment gateways. PLANORUM LLC does not store your full credit card information on our servers.</p>
        <h2 className="text-2xl font-bold text-slate-900">
          {"3. Authorization & Capture"}
        </h2>
        <p>When you place an order, your payment method will be authorized for the full amount. Payment is captured immediately upon order confirmation to begin processing your high-quality desk mat.</p>
        <h2 className="text-2xl font-bold text-slate-900">4. Taxes</h2>
        <p>Applicable sales tax will be calculated based on your shipping address and added to the total at checkout in accordance with local and state laws.</p>
        <h2 className="text-2xl font-bold text-slate-900">5. Billing Disputes</h2>
        <p>If you believe there is an error in your billing, please contact us immediately at contact@planorum.com. We will investigate and resolve legitimate errors within 5-10 business days.</p>
      </section>
    </div>
  </div>
);

export default BillingTerms;
