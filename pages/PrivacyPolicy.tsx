import React from 'react';

const PrivacyPolicy = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
    <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-sm border border-slate-100 prose prose-slate max-w-none">
      <h1 className="text-4xl font-serif font-bold text-slate-900 mb-8">Privacy Policy</h1>
      <p className="text-sm text-slate-400 mb-12 italic">Last Updated: January 2026</p>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">1. Data Collection</h2>
        <p className="text-slate-600">PLANORUM LLC collects basic information necessary to fulfill your orders, including name, shipping address, and email address. We use secure third-party processors for all payment data.</p>
        <h2 className="text-2xl font-bold text-slate-900">
          {"2. Cookies & Tracking"}
        </h2>
        <p className="text-slate-600">We use essential cookies to manage your shopping cart and provide a seamless browsing experience. We do not sell your data to third-party advertisers.</p>
        <h2 className="text-2xl font-bold text-slate-900">3. Security</h2>
        <p className="text-slate-600">We implement industry-standard security measures to protect your personal information from unauthorized access.</p>
        <h2 className="text-2xl font-bold text-slate-900">4. Contact Us</h2>
        <p className="text-slate-600">If you have any questions about this Privacy Policy, please contact us at contact@planorum.com.</p>
      </section>
    </div>
  </div>
);

export default PrivacyPolicy;
