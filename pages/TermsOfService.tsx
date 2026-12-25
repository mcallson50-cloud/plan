import React from 'react';

const TermsOfService = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
    <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-sm border border-slate-100 prose prose-slate max-w-none">
      <h1 className="text-4xl font-serif font-bold text-slate-900 mb-8">Terms of Service</h1>
      <p className="text-sm text-slate-400 mb-12 italic">Last Updated: January 2026</p>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">1. Agreement to Terms</h2>
        <p className="text-slate-600">By accessing or using the services provided by PLANORUM LLC ("Planorum," "we," "us," or "our"), you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
        <h2 className="text-2xl font-bold text-slate-900">2. Intellectual Property</h2>
        <p className="text-slate-600">PLANORUM LLC retains the rights to all designs in our curated collection, underlying technology, and software used to provide the service.</p>
        <h2 className="text-2xl font-bold text-slate-900">
          {"3. Shipping & Returns"}
        </h2>
        <p className="text-slate-600">Curated collection items can be returned within 30 days of delivery in original condition. Returns are also accepted for manufacturing defects or shipping damage.</p>
        <h2 className="text-2xl font-bold text-slate-900">4. Governing Law</h2>
        <p className="text-slate-600">These terms are governed by the laws of the State of Wyoming, where PLANORUM LLC is registered.</p>
      </section>
    </div>
  </div>
);

export default TermsOfService;
