import React from 'react';
import { motion } from 'framer-motion';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneIcon, ArrowRightIcon, CheckIcon, MapPinIcon, StarIcon, ExternalLinkIcon, GoogleLogoSvg } from './BrandIcons';

interface HeroProps {
  onExploreFleet: () => void;
  onInquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreFleet, onInquireClick }) => {
  return (
    <div className="relative bg-[#F7F5EE] text-slate-900 overflow-hidden">
      
      {/* =========================================================================
          1. FULL-BLEED LUXURY AUTOMOTIVE HERO — TAPI RIVERFRONT, SURAT
          ========================================================================= */}
      <section className="relative w-full min-h-[90vh] lg:h-[calc(100vh-76px)] flex items-center overflow-hidden bg-[#F7F5EE] select-none">
        
        {/* Single-Frame Ultra-HD Background: Tapi Riverfront Surat, Cable Bridge, Kia Carens & Dzire */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/swastik-hero-surat.webp"
            alt="Swastik Cab Verified Fleet at Tapi Riverfront Promenade overlooking Surat Cable-Stayed Bridge"
            className="w-full h-full object-cover object-right md:object-center pointer-events-none"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Desktop Left-to-Right Warm Ivory Wash Gradient */}
        <div 
          className="hidden md:block absolute inset-0 z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, #F7F5EE 0%, #F7F5EE 32%, rgba(247, 245, 238, 0.90) 48%, rgba(247, 245, 238, 0) 74%)'
          }}
        />

        {/* Mobile Bottom/Top Ivory Fade */}
        <div 
          className="block md:hidden absolute inset-0 z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(247,245,238,0.2) 0%, rgba(247,245,238,0.85) 35%, #F7F5EE 84%)'
          }}
        />

        {/* Seamless Blend under #F7F5EE Top Navigation Bar */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#F7F5EE] via-[#F7F5EE]/70 to-transparent z-10 pointer-events-none" />

        {/* Left Column Content Layer (Vertically Centered, Max-W-XL) */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full flex flex-col justify-center h-full pt-20 pb-16">
          
          <div className="max-w-xl lg:max-w-2xl flex flex-col items-start text-left space-y-4 md:space-y-5">
            
            {/* 1. Verified Google Reviews Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-stone-200/90 shadow-2xs hover:shadow-xs transition-all"
            >
              <GoogleLogoSvg className="w-4 h-4 shrink-0" />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <span className="text-xs font-black text-neutral-900 font-mono">4.9</span>
              <span className="text-stone-300">•</span>
              <a 
                href={SWASTIK_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-neutral-800 hover:text-amber-600 transition-colors inline-flex items-center gap-1 underline underline-offset-2 decoration-stone-300"
              >
                <span>Google Verified Reviews</span>
                <ExternalLinkIcon className="w-2.5 h-2.5 text-amber-600" />
              </a>
            </motion.div>

            {/* 2. Eyebrow: S W A S T I K   C A B */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            >
              <span 
                className="text-[#D97706] text-[13px] font-sans font-bold uppercase tracking-[0.28em] block leading-none"
                style={{ letterSpacing: '0.28em' }}
              >
                S W A S T I K &nbsp; C A B
              </span>
            </motion.div>

            {/* 3. Hero Display Title: No.1 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
            >
              <h1 
                className="font-serif font-black text-[#111827] text-7xl sm:text-8xl md:text-[124px] lg:text-[144px] leading-[0.92] tracking-tight m-0 p-0 drop-shadow-sm select-none"
                style={{
                  fontFamily: 'Playfair Display, "Fraunces", Didot, "Cinzel", "Bodoni MT", Georgia, serif',
                  lineHeight: 0.92
                }}
              >
                No.1
              </h1>
            </motion.div>

            {/* 4. Primary Subtitle: Your Trusted Travel Partner */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
            >
              <h2 className="text-[#1F2937] text-xl sm:text-2xl md:text-[26px] lg:text-[28px] font-sans font-medium tracking-normal leading-snug">
                Your Trusted Travel Partner
              </h2>
            </motion.div>

            {/* 5. Pricing Subtext */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
            >
              <p className="text-[#4B5563] text-sm sm:text-base md:text-[16px] font-sans font-normal tracking-wide">
                Premium cab service starting at <span className="font-bold text-[#D97706]">₹12/km*</span>
              </p>
            </motion.div>

            {/* 6. Brand-Aligned Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
              className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4"
            >
              {/* Primary CTA (BOOK NOW) */}
              <button
                type="button"
                onClick={onInquireClick}
                className="group relative inline-flex items-center justify-center bg-[#111827] hover:bg-[#F59E0B] text-white hover:text-[#111827] px-10 py-4 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 ease-out shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.99]"
                style={{
                  borderRadius: '0px'
                }}
              >
                <span>Book Now</span>
              </button>

              {/* Secondary CTA (CALL SURAT DESK) */}
              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2.5 text-[#111827] hover:text-[#D97706] text-xs font-semibold tracking-[0.14em] uppercase transition-colors px-4 py-3 border border-transparent hover:border-stone-300"
              >
                <PhoneIcon className="w-4 h-4 text-[#D97706]" />
                <span>Call Surat Desk</span>
              </a>
            </motion.div>

          </div>

        </div>

        {/* Scroll Indicator: Minimal mouse icon centered cleanly in a frosted ivory pill */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 px-4 py-1.5 rounded-full bg-[#F7F5EE]/85 backdrop-blur-sm border border-stone-200/80 shadow-sm opacity-90 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#374151] font-sans font-bold">Scroll to explore</span>
          <div className="w-3.5 h-5 border border-[#374151] rounded-full flex justify-center p-0.5">
            <div className="w-1 h-1 bg-[#374151] rounded-full animate-bounce" />
          </div>
        </div>

      </section>

      {/* =========================================================================
          2. FIXED UPFRONT TARIFFS & VALUES SECTION (COHESIVE LIGHT PALETTE)
          ========================================================================= */}
      <section className="relative py-16 md:py-24 bg-white text-neutral-950 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-4"
          >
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
          </motion.div>

          {/* 4 Clean Value Points Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
            
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-5 rounded-xl bg-[#F7F5EE]/60 hover:bg-[#F7F5EE] border border-stone-200 transition-all hover:shadow-md flex items-start gap-3.5 shadow-2xs"
            >
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Doorstep Pickup Across Surat</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Adajan, Vesu, Ring Road, Varachha & Pal</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-5 rounded-xl bg-[#F7F5EE]/60 hover:bg-[#F7F5EE] border border-stone-200 transition-all hover:shadow-md flex items-start gap-3.5 shadow-2xs"
            >
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Zero Surge Guarantee</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">No weather spikes or festival multipliers</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-5 rounded-xl bg-[#F7F5EE]/60 hover:bg-[#F7F5EE] border border-stone-200 transition-all hover:shadow-md flex items-start gap-3.5 shadow-2xs"
            >
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Fastag Passthrough Billing</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Transparent tolls verified with electronic receipts</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="p-5 rounded-xl bg-[#F7F5EE]/60 hover:bg-[#F7F5EE] border border-stone-200 transition-all hover:shadow-md flex items-start gap-3.5 shadow-2xs"
            >
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Commercial RTO Tourist Plates</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Fully licensed yellow plate interstate fleets</p>
              </div>
            </motion.div>

          </div>

          {/* Action CTAs & Office Line */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 pt-8"
          >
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
          </motion.div>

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
