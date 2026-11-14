import React from 'react';
import { ArrowRight, MapPin, Sparkles, Compass, ShieldCheck, Zap, Receipt, CheckCircle2 } from 'lucide-react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneCallIcon } from './BrandIcons';
import { Card3D } from './Card3D';

interface HeroProps {
  onExploreFleet: () => void;
  onInquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreFleet, onInquireClick }) => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-amber-50/70 via-white to-slate-50 border-b border-slate-200 overflow-hidden">
      
      {/* Visual Ambiance & Atmospheric Depth Gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-3xl pointer-events-none -mt-40" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#0000000a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Editorial Mobility Architecture */}
          <div className="lg:col-span-7 space-y-7">
            
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-amber-300 shadow-xs backdrop-blur-md">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-black text-neutral-950 tracking-wide uppercase">
                24/7 Surat Dispatch Desk Active
              </span>
              <span className="text-slate-300 font-light">•</span>
              <span className="text-xs font-bold text-amber-700">Surat & Outstation</span>
            </div>

            {/* Display Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-[1.06]">
                Fixed Upfront Tariffs. <br />
                <span className="relative inline-block text-neutral-950">
                  Pristine Cab.
                  <span className="absolute bottom-1.5 left-0 w-full h-3.5 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 -z-10 opacity-70 rounded-sm" />
                </span>{' '}
                <span className="text-amber-600">Zero Surge.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal pt-1">
                Travel comfortably between Surat, Mumbai Airport, Ahmedabad, and the Statue of Unity. Sanitized vehicles, background-checked chauffeurs, direct Fastag digital billing, and genuine 24/7 human dispatch.
              </p>
            </div>

            {/* 4 Interactive Bento Value Blocks with Physical Depth */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all duration-200 group flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin className="w-4 h-4 text-amber-700" />
                </div>
                <div>
                  <h2 className="text-xs font-black text-neutral-950 leading-tight">Doorstep Pickup Across Surat</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Adajan, Vesu, Ring Road, Varachha & Pal</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all duration-200 group flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 group-hover:scale-105 transition-transform">
                  <Zap className="w-4 h-4 text-emerald-700" />
                </div>
                <div>
                  <h2 className="text-xs font-black text-neutral-950 leading-tight">Zero Surge Guarantee</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">No weather spikes or Diwali festival multipliers</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all duration-200 group flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-blue-100 text-blue-800 shrink-0 group-hover:scale-105 transition-transform">
                  <Receipt className="w-4 h-4 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-xs font-black text-neutral-950 leading-tight">Fastag Passthrough Billing</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Transparent tolls verified with electronic receipts</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all duration-200 group flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-purple-100 text-purple-800 shrink-0 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-4 h-4 text-purple-700" />
                </div>
                <div>
                  <h2 className="text-xs font-black text-neutral-950 leading-tight">Commercial RTO Tourist Plates</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Fully licensed yellow plate interstate fleets</p>
                </div>
              </div>

            </div>

            {/* Direct Conversion Buttons (High-Contrast Tactile Surfaces) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              
              <a
                href={SWASTIK_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider border-2 border-amber-500 shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-800" />
                <span>Instant WhatsApp Inquiry</span>
                <ArrowRight className="w-4 h-4 ml-0.5 text-neutral-950" />
              </a>

              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2.5 px-5 py-4 rounded-2xl bg-neutral-950 hover:bg-neutral-800 text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <PhoneCallIcon className="w-4 h-4 text-amber-400" />
                <span>Call Surat Desk</span>
              </a>

              <button
                type="button"
                onClick={onExploreFleet}
                className="inline-flex items-center gap-1.5 px-5 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 hover:text-neutral-950 font-black text-xs uppercase tracking-wider border border-slate-300 shadow-2xs hover:shadow-sm transition-all"
              >
                <span>View Tariffs</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

            {/* Verified Location Bar */}
            <div className="pt-3 border-t border-slate-200/80 flex items-center gap-2 text-xs text-slate-600">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Office Address: <strong>Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam, Surat, Gujarat 394210</strong>
              </span>
            </div>

          </div>

          {/* Right Column: Interactive 3D Perspective Holographic Showcase */}
          <div className="lg:col-span-5">
            <Card3D depth={18} glowColor="rgba(250, 204, 21, 0.28)">
              <div className="relative rounded-3xl bg-neutral-950 text-white p-6 sm:p-7 shadow-2xl border border-neutral-800 overflow-hidden">
                
                {/* Visual Glass Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-700 p-1.5 flex items-center justify-center shadow-inner">
                      <img 
                        src="/assets/swastik-logo.png" 
                        alt="Swastik Cab Official Logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-sm sm:text-base text-white tracking-tight flex items-center gap-1.5">
                        Toyota Innova Crysta
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      </h2>
                      <p className="text-[11px] text-slate-400">Executive Highway Chauffeur Fleet</p>
                    </div>
                  </div>
                  <span className="font-mono font-black text-xs bg-amber-400 text-neutral-950 px-3 py-1 rounded-lg shadow-sm">
                    ₹19 / KM
                  </span>
                </div>

                {/* Photo Area with Real Car */}
                <div className="my-5 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 relative group">
                  <img
                    src="/assets/innova.jpg"
                    alt="Toyota Innova Crysta Fleet at Swastik Cab Surat"
                    className="w-full h-52 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                    width="600"
                    height="350"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white">
                    <span className="font-bold px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md flex items-center gap-1.5 text-amber-300">
                      <Compass className="w-3.5 h-3.5 text-amber-400" /> Surat Stationed
                    </span>
                    <span className="font-bold px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 100% Sanitized
                    </span>
                  </div>
                </div>

                {/* 3D Metric Blocks */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/90 shadow-inner">
                    <span className="font-black text-white block text-xs">7 Seater</span>
                    <span className="text-[10px] text-slate-400">Captain Chairs</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/90 shadow-inner">
                    <span className="font-black text-white block text-xs">Dual AC</span>
                    <span className="text-[10px] text-slate-400">Multi-Row Climate</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/90 shadow-inner">
                    <span className="font-black text-white block text-xs">4 Large Bags</span>
                    <span className="text-[10px] text-slate-400">Airport Luggage</span>
                  </div>
                </div>

                {/* Instant WhatsApp Action Button */}
                <div className="mt-5 pt-4 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={onInquireClick}
                    className="w-full text-center py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
                    <span>Inquire Crysta on WhatsApp</span>
                  </button>
                </div>

              </div>
            </Card3D>
          </div>

        </div>
      </div>
    </section>
  );
};
