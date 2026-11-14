import React from 'react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneIcon, ArrowRightIcon, CheckIcon, MapPinIcon } from './BrandIcons';

interface HeroProps {
  onExploreFleet: () => void;
  onInquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreFleet, onInquireClick }) => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Direct and Honest Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                Official Surat Taxi & Outstation Fleet Service
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight leading-[1.15]">
                Fixed Upfront Tariffs. Pristine Cab. Zero Surge.
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
                Travel comfortably between Surat, Mumbai Airport, Ahmedabad, and the Statue of Unity. Sanitized vehicles, background-checked chauffeurs, direct Fastag digital billing, and genuine 24/7 human dispatch.
              </p>
            </div>

            {/* 4 Clean Value Points Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              
              <div className="p-4 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200 transition-colors flex items-start gap-3">
                <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-neutral-950">Doorstep Pickup Across Surat</h2>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">Adajan, Vesu, Ring Road, Varachha & Pal</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200 transition-colors flex items-start gap-3">
                <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-neutral-950">Zero Surge Guarantee</h2>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">No weather spikes or festival multipliers</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200 transition-colors flex items-start gap-3">
                <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-neutral-950">Fastag Passthrough Billing</h2>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">Transparent tolls verified with electronic receipts</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200 transition-colors flex items-start gap-3">
                <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-neutral-950">Commercial RTO Tourist Plates</h2>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">Fully licensed yellow plate interstate fleets</p>
                </div>
              </div>

            </div>

            {/* Direct Conversion Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SWASTIK_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-sm transition-all hover:shadow active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
                <span>Instant WhatsApp Inquiry</span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-neutral-950" />
              </a>

              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all hover:shadow active:scale-[0.99]"
              >
                <PhoneIcon className="w-4 h-4 text-amber-400" />
                <span>Call Surat Desk</span>
              </a>

              <button
                type="button"
                onClick={onExploreFleet}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-neutral-900 font-bold text-xs uppercase tracking-wider border border-slate-300 shadow-sm transition-all active:scale-[0.99]"
              >
                <span>View Tariffs</span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>

            {/* Office Address Location Line */}
            <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
              <MapPinIcon className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Office: <strong>Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam, Surat, Gujarat 394210</strong>
              </span>
            </div>

          </div>

          {/* Right Column: Real Car Showcase (Toyota Innova Crysta) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-neutral-950 text-white p-6 shadow-md border border-neutral-800">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div>
                  <h2 className="font-bold text-sm text-white">Toyota Innova Crysta</h2>
                  <p className="text-[11px] text-slate-400">Executive Highway Chauffeur Fleet</p>
                </div>
                <span className="font-mono font-bold text-xs bg-amber-400 text-neutral-950 px-2.5 py-1 rounded">
                  ₹19 / KM
                </span>
              </div>

              {/* Photo */}
              <div className="my-4 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-800">
                <img
                  src="/assets/innova.jpg"
                  alt="Toyota Innova Crysta Fleet at Swastik Cab Surat"
                  className="w-full h-48 sm:h-52 object-cover"
                  loading="eager"
                  width="600"
                  height="350"
                />
              </div>

              {/* Real Specs */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                  <span className="font-bold text-white block">7 Seater</span>
                  <span className="text-[10px] text-slate-400">Captain Chairs</span>
                </div>
                <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                  <span className="font-bold text-white block">Dual AC</span>
                  <span className="text-[10px] text-slate-400">Climate Control</span>
                </div>
                <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                  <span className="font-bold text-white block">4 Bags</span>
                  <span className="text-[10px] text-slate-400">Luggage Boot</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={onInquireClick}
                  className="w-full text-center py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
                  <span>Inquire Crysta on WhatsApp</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
