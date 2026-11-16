import React from 'react';
import { motion } from 'framer-motion';
import { LOCAL_PACKAGES } from '../lib/data';
import { WhatsAppIcon } from './BrandIcons';

export const TariffTable: React.FC = () => {
  return (
    <section id="tariffs" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md">
            Tariff Rate Card
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
            Surat City Hourly Rental Packages
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Flat hourly local packages inside Surat municipal boundaries. Unlimited stops with full air conditioning.
          </p>
        </motion.div>

        {/* Table Container */}
        <motion.div 
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs font-bold uppercase border-b border-slate-200">
                  <th className="py-3.5 px-5">Package</th>
                  <th className="py-3.5 px-5">Sedan (Dzire / Etios)</th>
                  <th className="py-3.5 px-5">SUV (Ertiga)</th>
                  <th className="py-3.5 px-5">Kia Carens (7 Seater)</th>
                  <th className="py-3.5 px-5">Innova Crysta</th>
                  <th className="py-3.5 px-5">Extra KM / Hr</th>
                  <th className="py-3.5 px-5 text-right">Inquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {LOCAL_PACKAGES.map((pkg) => (
                  <tr key={pkg.package} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-extrabold text-neutral-950 text-sm">{pkg.package}</div>
                      <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block mt-0.5">
                        {pkg.badge}
                      </span>
                      <p className="text-xs text-slate-500 mt-1">{pkg.description}</p>
                    </td>
                    <td className="py-4 px-5 font-mono font-bold text-neutral-950 text-base">{pkg.sedan}</td>
                    <td className="py-4 px-5 font-mono font-bold text-neutral-950 text-base">{pkg.suv}</td>
                    <td className="py-4 px-5 font-mono font-bold text-neutral-950 text-base">{pkg.carens}</td>
                    <td className="py-4 px-5 font-mono font-bold text-neutral-950 text-base">{pkg.crysta}</td>
                    <td className="py-4 px-5 font-mono text-xs text-slate-600">
                      <div>{pkg.extraKm}</div>
                      <div>{pkg.extraHr}</div>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <motion.a
                        whileTap={{ scale: 0.98 }}
                        href={`https://wa.me/919173307039?text=${encodeURIComponent(
                          `Hello Swastik Cab, I want to inquire about local package: ${pkg.package}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-amber-400" />
                        <span>Inquire</span>
                      </motion.a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* 3 Guidance Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-700">
          <motion.div 
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 shadow-2xs hover:shadow-md transition-all"
          >
            <h3 className="font-bold text-neutral-950 text-sm mb-1.5">Outstation Minimums</h3>
            <p className="leading-relaxed text-slate-600">
              Sedan (Dzire/Etios), Ertiga & Kia Carens: <strong>300 KM / day</strong>.<br />
              Innova Crysta: <strong>250 KM / day</strong>.<br />
              Calculated garage-to-garage from our Surat dispatch station.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 shadow-2xs hover:shadow-md transition-all"
          >
            <h3 className="font-bold text-neutral-950 text-sm mb-1.5">DA Allowance (Not Included)</h3>
            <p className="leading-relaxed text-slate-600">
              Driver Allowance (DA) of ₹300 per day/night is applicable separately and is not included in the base per-KM vehicle rates.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.24, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 shadow-2xs hover:shadow-md transition-all"
          >
            <h3 className="font-bold text-neutral-950 text-sm mb-1.5">Tolls & Taxes (Not Included)</h3>
            <p className="leading-relaxed text-slate-600">
              National Highway Fastag tolls, parking fees, and interstate border entry taxes are not included in the per-km rate and are billed directly at actuals.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
