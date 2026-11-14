import React from 'react';
import { ShieldCheck, Clock, Receipt, Headphones, Building2 } from 'lucide-react';
import { TRUST_PILLARS, SWASTIK_INFO } from '../lib/data';

export const SafetyTrust: React.FC = () => {
  return (
    <section id="safety" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md">
            Safety & Standards
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
            Professional Standards You Can Count On
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Swastik Cab works with full-time, vetted chauffeurs committed to highway safety and reliable service across South Gujarat.
          </p>
        </div>

        {/* 4 Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_PILLARS.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    {idx === 0 && <ShieldCheck className="w-5 h-5" />}
                    {idx === 1 && <Clock className="w-5 h-5" />}
                    {idx === 2 && <Receipt className="w-5 h-5" />}
                    {idx === 3 && <Headphones className="w-5 h-5" />}
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-neutral-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Mobility Card */}
        <div className="mt-10 rounded-2xl bg-neutral-950 text-white p-8 border border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-700 text-amber-400 text-xs font-bold uppercase">
                <Building2 className="w-3.5 h-3.5" />
                Corporate & Business Mobility
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Dedicated Mobility for Surat Diamond Bourse & Hazira Industrial Belt
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                We handle VIP buyer transfers, staff transit, and multi-vehicle conference fleets with full GST compliant invoicing and verified chauffeurs.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <a
                href="https://wa.me/919173307039?text=Hello%20Swastik%20Cab%2C%20I%20would%20like%20to%20inquire%20about%20corporate%20mobility%20and%20GST%20billing."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Inquire Corporate Mobility
              </a>
              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="w-full text-center py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs border border-neutral-700 transition-colors"
              >
                Call Support: +91 91733 07039
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
