import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Tabs from '@radix-ui/react-tabs';
import { useAppConfig } from '../lib/AppConfigContext';
import { WhatsAppIcon, ArrowRightIcon, CheckIcon } from './BrandIcons';

export const FleetShowroom: React.FC = () => {
  const { fleetItems } = useAppConfig();
  const [activeTab, setActiveTab] = useState<string>('All');
  const categories = ['All', 'Sedan', 'SUV', 'Luxury'];

  const filteredFleet = activeTab === 'All' 
    ? fleetItems 
    : fleetItems.filter((item) => {
        if (activeTab === 'Sedan') return item.id.includes('dzire') || item.id.includes('etios');
        if (activeTab === 'SUV') return item.id.includes('ertiga') || item.id.includes('carens');
        if (activeTab === 'Luxury') return item.id.includes('crysta');
        return true;
      });

  return (
    <section id="fleet" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded">
              Commercial Tourist Fleet
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
              Our Vehicle Fleet & Rates
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-xl">
              Clean, fully air-conditioned vehicles with commercial RTO permits, fastag tags, and experienced highway chauffeurs.
            </p>
          </div>

          <div className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 shadow-xs">
            <span>Sedan/Ertiga/Carens: 300 KM min/day • Innova Crysta: 250 KM min/day • DA & Tolls not included</span>
          </div>
        </motion.div>

        {/* Tabs Filter */}
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-slate-200">
            {categories.map((cat) => (
              <Tabs.Trigger
                key={cat}
                value={cat}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === cat
                    ? 'bg-neutral-950 text-white'
                    : 'bg-white text-slate-700 hover:text-neutral-950 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? 'All Vehicles' : `${cat} Class`}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* Clean Cards Grid (Zero purple gradients, zero glowing orbs) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFleet.map((vehicle, idx) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-xl border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Photo with clean details */}
                  <div className="relative h-56 bg-slate-100 overflow-hidden">
                    <img
                      src={vehicle.imageUrl}
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="text-xs font-bold bg-neutral-950 text-white px-2.5 py-1 rounded">
                        {vehicle.tag}
                      </span>
                      <span className="text-xs font-mono font-bold bg-amber-400 text-neutral-950 px-2.5 py-1 rounded">
                        {vehicle.ratePerKm}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="text-[11px] font-mono font-bold bg-black/80 text-white px-2 py-0.5 rounded">
                        Min: {vehicle.minKm}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold text-neutral-950 mb-2">
                      {vehicle.name}
                    </h3>

                    {/* Specs info */}
                    <div className="flex flex-wrap gap-2 mb-3 text-xs font-medium text-slate-700">
                      <span className="px-2 py-1 rounded bg-slate-100 font-semibold">{vehicle.minKm}</span>
                      <span className="px-2 py-1 rounded bg-slate-100 font-semibold">{vehicle.tag}</span>
                    </div>

                    <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                      <strong className="text-slate-800">Suitability:</strong> {vehicle.idealFor}
                    </p>

                    {/* Features list */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-xs text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">Commercial Permit</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">Fastag Digital Toll</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">Chilled Dual AC</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">Zero Surge Fare</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp CTA */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1">
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={`https://wa.me/919173307039?text=${encodeURIComponent(`Hello Swastik Cab, I want to inquire about ${vehicle.name} (${vehicle.ratePerKm}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neutral-950 hover:bg-amber-400 text-white hover:text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-amber-400 group-hover/btn:text-emerald-800 transition-colors" />
                    <span>Inquire {vehicle.name.split('/')[0]} on WhatsApp</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 ml-1 text-slate-400 group-hover/btn:text-neutral-950 group-hover/btn:translate-x-1 transition-all" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </Tabs.Root>

      </div>
    </section>
  );
};
