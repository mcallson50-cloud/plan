import React from 'react';
import { Mail, Phone, MapPin, Globe, Clock } from 'lucide-react';

const ContactInfo = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
    <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-sm border border-slate-100 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-serif font-bold text-slate-900">Official Contact Information</h1>
        <p className="text-slate-500">Legal and corporate communication details for PLANORUM LLC.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Mail size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Customer Support</h3>
              <p className="text-slate-500 text-sm">contact@planorum.com</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Phone size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Direct Contact</h3>
              <p className="text-slate-500 text-sm">+1 (945) 396 0950</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Mailing Address</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                7777 FOREST LN STE C-A94
                <br />
                DALLAS, TX 75230, USA
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-slate-50 text-slate-600 rounded-xl">
              <Globe size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Corporate Website</h3>
              <p className="text-slate-500 text-sm">www.planorum.com</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-slate-50 text-slate-600 rounded-xl">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Operating Hours</h3>
              <p className="text-slate-500 text-sm">Mon-Fri: 9:00 AM - 5:00 PM CST</p>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Registration Details</h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          PLANORUM LLC is a registered Limited Liability Company in the State of Wyoming, USA.
          <br />
          Registered Agent: REPUBLIC REGISTERED AGENT LLC, 5830 E 2nd St Ste 7000, Casper, WY 82609.
        </p>
      </div>
    </div>
  </div>
);

export default ContactInfo;
