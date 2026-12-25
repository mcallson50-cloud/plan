import React, { useState } from 'react';
import { Shield, CircleCheckBig } from 'lucide-react';

const DoNotSell = () => {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-sm border border-slate-100 space-y-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold text-slate-900">Do Not Sell or Share My Personal Information</h1>
          <p className="text-slate-500">If you are a California resident, you have the right under the CCPA to opt out of the "sale" or "sharing" of your personal information.</p>
        </div>
        <section className="space-y-6 text-slate-600">
          <p>PLANORUM LLC does not sell your personal information for monetary compensation. However, like many online retailers, we use cookies and tracking pixels for targeted advertising purposes, which may be considered "sharing" under certain laws.</p>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Shield className="text-indigo-600" size={24} />
                <h3 className="font-bold text-slate-900 text-lg">Your Privacy Choice</h3>
              </div>
              {submitted ? (
                <div className="flex items-center space-x-2 text-emerald-600 font-bold">
                  <CircleCheckBig size={20} />
                  <span>Opted Out</span>
                </div>
              ) : (
                <button onClick={() => setSubmitted(true)} className="bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition-all">Opt-Out Now</button>
              )}
            </div>
            <p className="text-sm">By clicking "Opt-Out Now", we will place a cookie on your browser to signal that you do not wish to have your information shared for targeted advertising. Note that this is browser-specific.</p>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 pt-8">Request Deletion</h2>
          <p>
            {"You may also request that we delete your personal data entirely from our records. To submit a deletion request, please email "}
            <strong>contact@planorum.com</strong>
            {" with the subject line \"Personal Data Deletion Request\"."}
          </p>
        </section>
      </div>
    </div>
  );
};

export default DoNotSell;
