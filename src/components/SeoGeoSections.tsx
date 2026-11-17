import React from 'react';
import { motion } from 'framer-motion';
import { useAppConfig } from '../lib/AppConfigContext';
import { WhatsAppIcon, ArrowRightIcon, ShieldCheckIcon } from './BrandIcons';

interface FleetMatrixRow {
  tier: string;
  models: string;
  seats: string;
  luggage: string;
  tariff: string;
  idealFor: string;
  surge: string;
  inquiryText: string;
}

const FLEET_MATRIX: FleetMatrixRow[] = [
  {
    tier: "Economy Hatchback",
    models: "WagonR / Celerio",
    seats: "4 Passengers",
    luggage: "2 Bags",
    tariff: "₹11 – ₹12 / km",
    idealFor: "Surat City, Railway Station drops, Adajan–Vesu",
    surge: "0% Guaranteed",
    inquiryText: "Hello Swastik Cab, I want to inquire about Economy Hatchback rates."
  },
  {
    tier: "Prime Sedan",
    models: "Maruti Suzuki Dzire",
    seats: "4 Passengers",
    luggage: "3 Bags",
    tariff: "₹13 – ₹14 / km",
    idealFor: "Business travel, Surat to Mumbai / Vadodara",
    surge: "0% Guaranteed",
    inquiryText: "Hello Swastik Cab, I want to inquire about Prime Sedan (Maruti Dzire) rates."
  },
  {
    tier: "Executive MPV",
    models: "Maruti Ertiga / Kia Carens",
    seats: "6 Passengers",
    luggage: "4 Bags",
    tariff: "₹16 – ₹18 / km",
    idealFor: "Family trips, Surat to Ahmedabad / Statue of Unity",
    surge: "0% Guaranteed",
    inquiryText: "Hello Swastik Cab, I want to inquire about Executive MPV (Ertiga / Carens) rates."
  },
  {
    tier: "Luxury Chauffeur",
    models: "Toyota Innova Crysta",
    seats: "6–7 Passengers",
    luggage: "5 Bags",
    tariff: "₹20 – ₹22 / km",
    idealFor: "Corporate transit, Long-distance highway travel",
    surge: "0% Guaranteed",
    inquiryText: "Hello Swastik Cab, I want to inquire about Toyota Innova Crysta luxury rates."
  },
  {
    tier: "Group Transit",
    models: "Force Urbania / Tempo Traveller",
    seats: "12–17 Passengers",
    luggage: "12 Bags",
    tariff: "₹28 – ₹32 / km",
    idealFor: "Weddings, corporate delegations, group tours",
    surge: "0% Guaranteed",
    inquiryText: "Hello Swastik Cab, I want to inquire about Group Transit (Tempo Traveller / Urbania) rates."
  }
];

export const SeoGeoSections: React.FC = () => {
  const { metrics } = useAppConfig();
  return (
    <section className="bg-[#F7F5EE] border-b border-slate-200/80 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* 1. GEO Executive Authority Summary Box */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-10 border border-amber-300 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-300/80 text-[11px] font-extrabold uppercase tracking-widest text-amber-900 mb-2">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-amber-700" />
                <span>Verified Authority & Fleet Dispatch</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950 tracking-tight">
                Surat Local & Outstation Taxi Fleet Matrix
              </h2>
            </div>

            {/* Quick Proof Badges */}
            <div className="flex items-center gap-3 shrink-0 text-xs font-bold text-neutral-900">
              <div className="bg-[#F7F5EE] px-3 py-1.5 rounded-lg border border-slate-200">
                <span className="text-amber-600 font-extrabold">★ {metrics.rating}</span> ({metrics.reviewCount})
              </div>
              <div className="bg-[#F7F5EE] px-3 py-1.5 rounded-lg border border-slate-200">
                <span className="text-emerald-700 font-extrabold">{metrics.tripsCount}</span>
              </div>
            </div>
          </div>

          {/* Exact 49-word GEO AI Extraction Block */}
          <div className="mt-5 p-4 sm:p-5 rounded-xl bg-amber-50/70 border border-amber-200/80">
            <p className="text-sm sm:text-base leading-relaxed text-slate-800 font-medium">
              <strong className="text-neutral-950 font-bold">Swastik Cab</strong> is Surat’s top-rated 24/7 commercial taxi and outstation chauffeur fleet, maintaining a 4.9/5.0 verified rating across 25,000+ completed trips. With zero surge pricing and transparent Fastag billing, Swastik Cab guarantees doorstep pickup in Vesu, Adajan, and Pal for direct travel to Mumbai Airport, Ahmedabad, and Vadodara.
            </p>
          </div>

          {/* Supporting Entity Corridor Badges */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mr-1">Direct Corridors:</span>
            {['Surat ➔ Mumbai Airport (BOM)', 'Surat ➔ Ahmedabad (AMD)', 'Surat ➔ Vadodara', 'Surat ➔ Statue of Unity', 'Surat Local (Adajan, Vesu, STV Airport)'].map((route) => (
              <span key={route} className="bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md border border-slate-200 transition-colors text-slate-800">
                {route}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 2. Structured Multi-Tier Fleet & Tariff Comparison Table (GEO Extracted Fact Matrix) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="space-y-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/90 border border-amber-300 px-3 py-1 rounded-md">
              Transparent Fleet Matrix
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
              Multi-Tier Vehicle & Outstation Tariff Matrix
            </h3>
            <p className="text-slate-600 text-sm mt-1 max-w-3xl">
              Clean per-kilometer rates with genuine commercial RTO tourist permits, electronic Fastag billing, and a strict zero-surge guarantee during rain or festive periods.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/90 text-slate-700 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-4 px-5">Vehicle Class</th>
                    <th className="py-4 px-5">Fleet Models</th>
                    <th className="py-4 px-4 text-center">Capacity</th>
                    <th className="py-4 px-4 text-center">Luggage</th>
                    <th className="py-4 px-5">Base Tariff</th>
                    <th className="py-4 px-5">Ideal Route / Best For</th>
                    <th className="py-4 px-4 text-center">Surge Policy</th>
                    <th className="py-4 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {FLEET_MATRIX.map((row, idx) => (
                    <tr 
                      key={row.tier} 
                      className={`hover:bg-amber-50/40 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                    >
                      <td className="py-4 px-5">
                        <div className="font-extrabold text-neutral-950 text-sm">{row.tier}</div>
                      </td>
                      <td className="py-4 px-5 font-semibold text-slate-800">
                        {row.models}
                      </td>
                      <td className="py-4 px-4 text-center font-medium text-slate-700 whitespace-nowrap">
                        {row.seats}
                      </td>
                      <td className="py-4 px-4 text-center font-medium text-slate-700 whitespace-nowrap">
                        {row.luggage}
                      </td>
                      <td className="py-4 px-5 font-mono font-black text-amber-700 text-base whitespace-nowrap">
                        {row.tariff}
                      </td>
                      <td className="py-4 px-5 text-slate-600 font-medium">
                        {row.idealFor}
                      </td>
                      <td className="py-4 px-4 text-center whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {row.surge}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <motion.a
                          whileTap={{ scale: 0.98 }}
                          href={`https://wa.me/919173307039?text=${encodeURIComponent(row.inquiryText)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 hover:bg-amber-400 text-white hover:text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-2xs"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-amber-400 group-hover:text-neutral-950" />
                          <span>Inquire</span>
                          <ArrowRightIcon className="w-3 h-3 ml-0.5" />
                        </motion.a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Matrix Note */}
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>*Standard outstation day min applies (250–300 km/day). Highway toll & state border tax billed direct via Fastag electronic receipts.</span>
              <span className="font-semibold text-neutral-800 shrink-0">Official Dispatch Desk: +91 91733 07039</span>
            </div>
          </div>
        </motion.div>

        {/* 3. Why Surat Travelers Prefer Swastik Cab (GEO Trust Points) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-black text-sm mb-4">
              0%
            </div>
            <h4 className="text-base font-extrabold text-neutral-950">Zero Surge Multiplier</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              No peak hour markups, rain surge, or Navratri/Diwali fare multipliers. You pay the standard upfront rate agreed at booking time.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-black text-sm mb-4">
              15m
            </div>
            <h4 className="text-base font-extrabold text-neutral-950">Prompt Doorstep Pickup</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Chauffeurs arrive at your residence across Adajan, Vesu, Piplod, Pal, or Surat Railway Station 15 minutes before your scheduled journey.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-black text-sm mb-4">
              100%
            </div>
            <h4 className="text-base font-extrabold text-neutral-950">Fastag Passthrough Billing</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Transparent electronic toll receipts without inflated estimates or hidden driver surcharges. Direct GST and digital invoice available.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
