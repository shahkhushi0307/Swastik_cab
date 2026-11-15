import React from 'react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneIcon, ArrowRightIcon, CheckIcon, MapPinIcon } from './BrandIcons';

interface HeroProps {
  onExploreFleet: () => void;
  onInquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreFleet, onInquireClick }) => {
  return (
    <div className="relative bg-neutral-950 text-white overflow-hidden">
      
      {/* =========================================================================
          1. FULL-BLEED LUXURY AUTOMOTIVE HERO (100VH) — BMW INDIA AESTHETIC
          ========================================================================= */}
      <section className="relative w-full h-screen min-h-[680px] flex items-center overflow-hidden bg-black select-none">
        
        {/* Background Image: High-resolution twilight waterfront scene with 2 MUV cabs */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bmw-hero-twilight.jpg"
            alt="Swastik Cab Luxury Fleet at Twilight Waterfront Skyline"
            className="w-full h-full object-cover object-right md:object-center transform scale-100 transition-transform duration-1000 ease-out"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Desktop Left-to-Right Dark Gradient Overlay (high contrast for text, cars preserved) */}
        <div 
          className="hidden md:block absolute inset-0 z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, #000000 0%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0) 65%)'
          }}
        />

        {/* Mobile Bottom-to-Top Dark Gradient Overlay */}
        <div 
          className="block md:hidden absolute inset-0 z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 45%, #000000 90%)'
          }}
        />

        {/* Ambient Top Shadow for sticky header clarity */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />

        {/* Hero Content Layer */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full flex flex-col justify-center h-full pt-20 pb-12">
          
          <div className="max-w-xl lg:max-w-2xl flex flex-col items-start text-left space-y-4 md:space-y-6">
            
            {/* 1. Eyebrow Text */}
            <span 
              className="text-white text-[14px] font-sans font-medium uppercase tracking-[0.25em] block leading-none"
              style={{ letterSpacing: '0.25em' }}
            >
              S W A S T I K &nbsp; C A B
            </span>

            {/* 2. Hero Display Title: No.1 in oversized, sharp high-contrast serif/display font */}
            <h1 
              className="font-serif font-black text-white text-7xl sm:text-8xl md:text-[130px] lg:text-[145px] leading-[0.92] tracking-tight m-0 p-0 drop-shadow-2xl select-none"
              style={{
                fontFamily: 'Playfair Display, Didot, "Cinzel", "Bodoni MT", Georgia, serif',
                lineHeight: 0.92
              }}
            >
              No.1
            </h1>

            {/* 3. Primary Subtitle */}
            <h2 className="text-white text-xl sm:text-2xl md:text-[24px] font-sans font-medium tracking-normal leading-snug">
              Your Trusted Travel Partner
            </h2>

            {/* 4. Pricing Subtext */}
            <p className="text-[#E0E0E0] text-sm sm:text-base md:text-[16px] font-sans font-light tracking-wide">
              Premium cab service starting at ₹12/km*
            </p>

            {/* 5. Minimalist Ghost CTA Button */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onInquireClick}
                className="group relative inline-flex items-center justify-center border border-white bg-transparent text-white text-[14px] font-medium tracking-widest uppercase transition-all duration-300 ease-out hover:bg-white hover:text-black hover:scale-[1.02] active:scale-[0.99] shadow-lg hover:shadow-2xl"
                style={{
                  padding: '14px 48px',
                  borderRadius: '0px' // sharp corners
                }}
              >
                <span>Book Now</span>
              </button>

              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors px-2 py-3"
              >
                <PhoneIcon className="w-3.5 h-3.5 text-amber-400" />
                <span>Call Surat Desk</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom subtle scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase tracking-widest text-white/70 font-sans">Scroll to explore</span>
          <div className="w-4 h-7 border border-white/40 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
          </div>
        </div>

      </section>

      {/* =========================================================================
          2. FIXED UPFRONT TARIFFS & VALUES SECTION (PROPERLY POSITIONED BELOW)
          ========================================================================= */}
      <section className="relative py-16 md:py-24 bg-white text-neutral-950 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Official Surat Taxi & Outstation Fleet Service
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight leading-[1.15]">
              Fixed Upfront Tariffs. Pristine Cab. Zero Surge.
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              Travel comfortably between Surat, Mumbai Airport, Ahmedabad, and the Statue of Unity. Sanitized vehicles, background-checked chauffeurs, direct Fastag digital billing, and genuine 24/7 human dispatch.
            </p>
          </div>

          {/* 4 Clean Value Points Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
            
            <div className="p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3.5 shadow-sm">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Doorstep Pickup Across Surat</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Adajan, Vesu, Ring Road, Varachha & Pal</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3.5 shadow-sm">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Zero Surge Guarantee</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">No weather spikes or festival multipliers</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3.5 shadow-sm">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Fastag Passthrough Billing</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Transparent tolls verified with electronic receipts</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3.5 shadow-sm">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Commercial RTO Tourist Plates</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Fully licensed yellow plate interstate fleets</p>
              </div>
            </div>

          </div>

          {/* Action CTAs & Office Line */}
          <div className="flex flex-wrap items-center gap-3 pt-8">
            <a
              href={SWASTIK_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-sm transition-all active:scale-[0.99]"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
              <span>Instant WhatsApp Inquiry</span>
              <ArrowRightIcon className="w-3.5 h-3.5 text-neutral-950" />
            </a>

            <a
              href={`tel:${SWASTIK_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-[0.99]"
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
          <div className="mt-8 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
            <MapPinIcon className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Office: <strong>Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam, Surat, Gujarat 394210</strong>
            </span>
          </div>

        </div>
      </section>

    </div>
  );
};
