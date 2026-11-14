import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, Sparkles, Shield, Compass } from 'lucide-react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneCallIcon } from './BrandIcons';
import { Card3D } from './Card3D';

interface HeroProps {
  onExploreFleet: () => void;
  onInquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreFleet, onInquireClick }) => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-amber-50/60 via-white to-slate-50 border-b border-slate-200 overflow-hidden">
      
      {/* Subtle Geometric Background Accents (Ola & Rapido mobility motif) */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-amber-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-yellow-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Sharp Editorial Mobility Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-neutral-950 tracking-tight leading-[1.08]">
              Fixed Upfront Tariffs. <br />
              <span className="relative inline-block text-neutral-950">
                Pristine Cab.
                <span className="absolute bottom-1 left-0 w-full h-3 bg-amber-300 -z-10 opacity-70 rounded-md" />
              </span>{' '}
              <span className="text-slate-600">Zero Surge.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
              Travel comfortably between Surat, Mumbai Airport, Ahmedabad, and the Statue of Unity. Sanitized vehicles, background-checked chauffeurs, direct Fastag digital billing, and genuine 24/7 human dispatch.
            </p>

            {/* Tactile 3D Mini Benefit Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                { title: 'Doorstep Pickup Across Surat', desc: 'Adajan, Vesu, Ring Road, Varachha & Pal' },
                { title: 'Zero Surge Guarantee', desc: 'No weather spikes or Diwali festival multipliers' },
                { title: 'Fastag Passthrough Billing', desc: 'Transparent tolls verified with electronic receipts' },
                { title: 'Commercial RTO Tourist Plates', desc: 'Fully licensed yellow plate interstate fleets' }
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-3 rounded-xl bg-white/90 border border-slate-200/90 shadow-xs hover:border-amber-400 hover:shadow-sm transition-all flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block leading-tight">{item.title}</span>
                    <span className="text-[11px] text-slate-500">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Action Triggers (Zero interactive booking bloat) */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={SWASTIK_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider border border-amber-500 shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-800" />
                <span>Instant WhatsApp Inquiry</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </a>

              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <PhoneCallIcon className="w-4 h-4 text-amber-400" />
                <span>Call Surat Desk</span>
              </a>

              <button
                type="button"
                onClick={onExploreFleet}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl text-slate-800 hover:text-neutral-950 font-bold text-xs uppercase tracking-wider hover:bg-white/80 transition-colors"
              >
                <span>View Tariffs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Hub info bar */}
            <div className="pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs text-slate-600">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Office Address: Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam, Surat, Gujarat 394210. Available 24/7.</span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Holographic Showcase Card */}
          <div className="lg:col-span-5">
            <Card3D depth={18} glowColor="rgba(250, 204, 21, 0.25)">
              <div className="relative rounded-3xl bg-neutral-950 text-white p-6 sm:p-7 shadow-2xl border border-neutral-800 overflow-hidden">
                
                {/* 3D Depth Specular Gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-neutral-900 border border-neutral-700 p-1 flex items-center justify-center shadow-inner">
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

                {/* Photo Area with 3D Float Visual */}
                <div className="my-5 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 relative group">
                  <img
                    src="/assets/innova.jpg"
                    alt="Toyota Innova Crysta Fleet at Swastik Cab Surat"
                    className="w-full h-52 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                    width="600"
                    height="350"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white">
                    <span className="font-semibold px-2 py-1 rounded-md bg-black/60 backdrop-blur-md flex items-center gap-1">
                      <Compass className="w-3 h-3 text-amber-400" /> Surat Stationed
                    </span>
                    <span className="font-bold text-amber-400 flex items-center gap-1">
                      <Shield className="w-3 h-3" /> Fully Sanitized
                    </span>
                  </div>
                </div>

                {/* Physical 3D Metric Blocks */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/80 shadow-inner">
                    <span className="font-bold text-white block text-xs">7 Seater</span>
                    <span className="text-[10px] text-slate-400">Captain Chairs</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/80 shadow-inner">
                    <span className="font-bold text-white block text-xs">Dual AC</span>
                    <span className="text-[10px] text-slate-400">Multi-Row Climate</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/80 shadow-inner">
                    <span className="font-bold text-white block text-xs">4 Large Bags</span>
                    <span className="text-[10px] text-slate-400">Airport Luggage</span>
                  </div>
                </div>

                {/* Instant WhatsApp Action */}
                <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onInquireClick}
                    className="w-full text-center py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-colors shadow-md"
                  >
                    Request Trip Inquiry On WhatsApp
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
