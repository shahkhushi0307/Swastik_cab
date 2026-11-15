import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { OUTSTATION_ROUTES } from '../lib/data';
import { WhatsAppIcon, ArrowRightIcon, MapPinIcon } from './BrandIcons';

export const OutstationBento: React.FC = () => {
  const [routeType, setRouteType] = useState<'all' | 'outstation' | 'local_surat'>('all');

  const filteredRoutes = routeType === 'all'
    ? OUTSTATION_ROUTES
    : OUTSTATION_ROUTES.filter((r) => r.type === routeType);

  return (
    <section id="routes" className="py-16 md:py-20 bg-white border-b border-slate-200">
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
              Corridors & Local City Routes
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
              Popular Outstation & Surat Local Routes
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Fixed transparent fares for regional highway corridors and intra-city Surat runs.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setRouteType('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                routeType === 'all' ? 'bg-neutral-950 text-white' : 'text-slate-600 hover:text-neutral-950'
              }`}
            >
              All Routes ({OUTSTATION_ROUTES.length})
            </button>
            <button
              type="button"
              onClick={() => setRouteType('outstation')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                routeType === 'outstation' ? 'bg-neutral-950 text-white' : 'text-slate-600 hover:text-neutral-950'
              }`}
            >
              Outstation (6)
            </button>
            <button
              type="button"
              onClick={() => setRouteType('local_surat')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                routeType === 'local_surat' ? 'bg-amber-400 text-neutral-950' : 'text-slate-600 hover:text-neutral-950'
              }`}
            >
              Surat Local (6)
            </button>
          </div>
        </motion.div>

        {/* 2-Column or 3-Column Clean Flat Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoutes.map((route, idx) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (idx % 6) * 0.08 }}
              className="bg-slate-50 hover:bg-white rounded-xl p-5 border border-slate-200 hover:border-amber-400 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    route.type === 'local_surat'
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-slate-200 text-slate-800'
                  }`}>
                    {route.type === 'local_surat' ? 'Surat Local Run' : `Outstation #${idx + 1}`}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800">
                    {route.recommendedVehicle}
                  </span>
                </div>

                {/* Cities */}
                <div className="space-y-1 mb-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPinIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate">From: {route.from}</span>
                  </div>
                  <h3 className="text-lg font-bold text-neutral-950 tracking-tight leading-snug">
                    {route.to}
                  </h3>
                </div>

                {/* Distance & Duration */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-white border border-slate-200 mb-3 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">Distance</span>
                    <span className="font-mono font-bold text-neutral-950">{route.distance}</span>
                  </div>
                  <div className="h-6 w-px bg-slate-200" />
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">Est. Time</span>
                    <span className="font-mono font-bold text-neutral-950">{route.duration}</span>
                  </div>
                </div>

                {/* Rates */}
                <div className="grid grid-cols-2 gap-2 mb-3 p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-950 block">One-Way Drop</span>
                    <span className="text-base font-black font-mono text-neutral-950">{route.oneWayRate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-950 block">Round Trip</span>
                    <span className="text-base font-black font-mono text-neutral-950">{route.roundTripRate}</span>
                  </div>
                </div>

                {/* Route bullets */}
                <ul className="space-y-1 mb-4 text-xs text-slate-700">
                  {route.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Link */}
              <a
                href={`https://wa.me/919173307039?text=${encodeURIComponent(
                  `Hello Swastik Cab, I want to inquire about route: ${route.from} to ${route.to}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white hover:bg-neutral-950 text-neutral-950 hover:text-white border border-slate-300 hover:border-neutral-950 font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-2xs hover:shadow-md hover:scale-[1.01] active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-700 group-hover/btn:text-amber-400 transition-colors" />
                <span>Inquire This Route</span>
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-slate-500 mt-6 text-center">
          Note: Base rates for sedan. Final cost varies by vehicle class selected. Tolls, airport parking, and state taxes billed at actuals.
        </p>

      </div>
    </section>
  );
};
