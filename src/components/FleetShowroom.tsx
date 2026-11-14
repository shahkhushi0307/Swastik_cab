import React, { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Users, Briefcase, Snowflake, CheckCircle, ArrowUpRight, Info } from 'lucide-react';
import { FLEET_DATA } from '../lib/data';
import { WhatsAppIcon } from './BrandIcons';
import { Card3D } from './Card3D';

export const FleetShowroom: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const categories = ['All', 'Sedan', 'SUV', 'Luxury'];

  const filteredFleet = activeTab === 'All' 
    ? FLEET_DATA 
    : FLEET_DATA.filter((item) => item.category === activeTab);

  return (
    <section id="fleet" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-3 py-1 rounded-md">
              Commercial Tourist Fleet
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
              Our Vehicle Fleet & Rates
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-xl">
              Clean, fully air-conditioned vehicles with commercial RTO permits, fastag tags, and experienced highway chauffeurs.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
            <Info className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Sedan/Ertiga/Carens: 300 KM min/day • Innova Crysta: 250 KM min/day • DA & Tolls not included</span>
          </div>
        </div>

        {/* Tabs Filter */}
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-200">
            {categories.map((cat) => (
              <Tabs.Trigger
                key={cat}
                value={cat}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shadow-xs ${
                  activeTab === cat
                    ? 'bg-neutral-950 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:text-neutral-950 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? 'All Vehicles' : `${cat} Class`}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* 3D Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredFleet.map((vehicle) => (
              <Card3D key={vehicle.id} depth={12} glowColor="rgba(250, 204, 21, 0.18)">
                <div className="bg-white rounded-3xl border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden h-full">
                  <div>
                    {/* Photo with clean details */}
                    <div className="relative h-60 bg-slate-100 overflow-hidden group">
                      <img
                        src={vehicle.imageUrl}
                        alt={vehicle.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-xs font-bold bg-neutral-950 text-white px-3 py-1 rounded-lg shadow-sm">
                          {vehicle.tag}
                        </span>
                        <span className="text-xs font-mono font-black bg-amber-400 text-neutral-950 px-3 py-1 rounded-lg shadow-sm">
                          {vehicle.ratePerKm}
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <span className="text-[11px] font-mono font-bold bg-black/70 backdrop-blur-md text-white px-2.5 py-1 rounded-md">
                          Min: {vehicle.minKm}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-7">
                      <h3 className="text-xl sm:text-2xl font-black text-neutral-950 mb-3 tracking-tight">
                        {vehicle.name}
                      </h3>

                      {/* Capacity Pills */}
                      <div className="flex flex-wrap gap-2 mb-4 text-xs font-semibold text-slate-700">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100">
                          <Users className="w-3.5 h-3.5 text-slate-600" />
                          {vehicle.seats}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100">
                          <Briefcase className="w-3.5 h-3.5 text-slate-600" />
                          {vehicle.bags}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100">
                          <Snowflake className="w-3.5 h-3.5 text-slate-600" />
                          {vehicle.ac}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                        <strong className="text-slate-800">Suitability:</strong> {vehicle.idealFor}
                      </p>

                      {/* Features list */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-xs text-slate-700">
                        {vehicle.features.map((f) => (
                          <div key={f} className="flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Direct WhatsApp CTA */}
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2">
                    <a
                      href={`https://wa.me/919173307039?text=${encodeURIComponent(vehicle.inquiryMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm hover:shadow-md"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-amber-400" />
                      <span>Inquire {vehicle.name.split('/')[0]} on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 ml-1 text-slate-400" />
                    </a>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </Tabs.Root>

      </div>
    </section>
  );
};
