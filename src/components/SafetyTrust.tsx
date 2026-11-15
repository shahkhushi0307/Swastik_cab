import React from 'react';
import { motion } from 'framer-motion';
import { TRUST_PILLARS, SWASTIK_INFO } from '../lib/data';
import { ShieldIcon, PhoneIcon } from './BrandIcons';

export const SafetyTrust: React.FC = () => {
  return (
    <section id="safety" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded">
            Safety & Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
            Professional Standards You Can Count On
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Swastik Cab works with full-time, vetted chauffeurs committed to highway safety and reliable service across South Gujarat.
          </p>
        </motion.div>

        {/* 4 Trust Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_PILLARS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="bg-white rounded-xl p-5 border border-slate-200 hover:border-amber-400 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="p-2 rounded-lg bg-amber-50 text-amber-700">
                    <ShieldIcon className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-neutral-950 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Corporate Mobility Card */}
        <div className="mt-8 rounded-xl bg-neutral-950 text-white p-6 sm:p-8 border border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-amber-400 text-xs font-bold uppercase">
                Corporate & Business Mobility
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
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
                className="w-full text-center py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-[0.99]"
              >
                Inquire Corporate Mobility
              </a>
              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs border border-neutral-700 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
              >
                <PhoneIcon className="w-3.5 h-3.5 text-amber-400" />
                <span>Call Support: {SWASTIK_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
