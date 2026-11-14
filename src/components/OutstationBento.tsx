import React from 'react';
import { Clock, ArrowRight, Compass } from 'lucide-react';
import { OUTSTATION_ROUTES } from '../lib/data';
import { WhatsAppIcon } from './BrandIcons';
import { Card3D } from './Card3D';

export const OutstationBento: React.FC = () => {
  return (
    <section id="routes" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-3 py-1 rounded-md">
            Outstation Corridors
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
            Popular Outstation Routes from Surat
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Fixed tariffs for direct drops and round trips. Zero hidden night charges or driver penalty fees.
          </p>
        </div>

        {/* 6 Corridors 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUTSTATION_ROUTES.map((route, idx) => (
            <Card3D key={route.id} depth={10} glowColor="rgba(250, 204, 21, 0.2)">
              <div className="bg-slate-50 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group">
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/70">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Route #{idx + 1}</span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 shadow-2xs">
                      {route.recommendedVehicle}
                    </span>
                  </div>

                  {/* Cities */}
                  <div className="space-y-1 mb-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                      <Compass className="w-3.5 h-3.5 text-amber-600" />
                      <span>From: {route.from}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-neutral-950 group-hover:text-amber-600 transition-colors tracking-tight">
                      {route.to}
                    </h3>
                  </div>

                  {/* Distance & Duration */}
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/90 mb-4 text-xs shadow-2xs">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Distance</span>
                      <span className="font-mono font-black text-neutral-950 text-sm">{route.distance}</span>
                    </div>
                    <div className="h-7 w-px bg-slate-200" />
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Transit Time</span>
                      <span className="font-mono font-black text-neutral-950 text-sm flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {route.duration}
                      </span>
                    </div>
                  </div>

                  {/* Rates */}
                  <div className="grid grid-cols-2 gap-2.5 mb-4 p-3.5 rounded-2xl bg-amber-50/80 border border-amber-300/80 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-black text-amber-950 block">One-Way Drop</span>
                      <span className="text-base sm:text-lg font-black font-mono text-neutral-950">{route.oneWayRate}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-black text-amber-950 block">Round Trip</span>
                      <span className="text-base sm:text-lg font-black font-mono text-neutral-950">{route.roundTripRate}</span>
                    </div>
                  </div>

                  {/* Route bullets */}
                  <ul className="space-y-1.5 mb-5 text-xs text-slate-700">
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
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white hover:bg-neutral-950 text-neutral-950 hover:text-white border border-slate-300 hover:border-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-xs group-hover:shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-700 group-hover:text-amber-400" />
                  <span>Inquire Route</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card3D>
          ))}
        </div>

        <p className="text-xs text-slate-500 mt-6 text-center">
          Note: Base rates for sedan. Final cost varies by vehicle class selected. Tolls and state taxes billed at actual Fastag cost or bundled on request.
        </p>

      </div>
    </section>
  );
};
