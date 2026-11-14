import React, { useState } from 'react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneIcon, ArrowRightIcon, CheckIcon, MapPinIcon } from './BrandIcons';

interface HeroProps {
  onExploreFleet: () => void;
  onInquireClick: () => void;
}

const HERO_CARS = [
  {
    id: 'innova',
    name: 'Toyota Innova Crysta',
    category: 'Luxury Highway & Interstate Chauffeur',
    rate: '₹19 / KM',
    minCommitment: '250 KM / Day',
    image: '/assets/innova.jpg',
    specs: [
      { label: 'Seating', val: '7 Seater Luxury' },
      { label: 'Comfort', val: 'Dual AC Climate' },
      { label: 'Luggage', val: '4 Large Bags' },
      { label: 'Ideal For', val: 'Mumbai / Statue of Unity' }
    ]
  },
  {
    id: 'carens',
    name: 'Kia Carens',
    category: 'Premium Executive 7 Seater MUV',
    rate: '₹16 / KM',
    minCommitment: '300 KM / Day',
    image: '/assets/carens.jpg',
    specs: [
      { label: 'Seating', val: '7 Seater Premium' },
      { label: 'Comfort', val: 'Rear AC Vents' },
      { label: 'Luggage', val: '3 Medium Bags' },
      { label: 'Ideal For', val: 'Family Outstation & Airport' }
    ]
  },
  {
    id: 'ertiga',
    name: 'Maruti Suzuki Ertiga',
    category: 'Smart Hybrid Family 7 Seater',
    rate: '₹15 / KM',
    minCommitment: '300 KM / Day',
    image: '/assets/ertiga.jpg',
    specs: [
      { label: 'Seating', val: '7 Seater Comfort' },
      { label: 'Comfort', val: 'Chilled AC' },
      { label: 'Luggage', val: '2-3 Bags' },
      { label: 'Ideal For', val: 'Ahmedabad / Vadodara' }
    ]
  },
  {
    id: 'dzire',
    name: 'Maruti Suzuki Dzire',
    category: 'Executive Sedan for Swift Travel',
    rate: '₹11 / KM',
    minCommitment: '300 KM / Day',
    image: '/assets/dzire.jpg',
    specs: [
      { label: 'Seating', val: '4 Passengers' },
      { label: 'Comfort', val: 'Full AC Boot Space' },
      { label: 'Luggage', val: '2 Big Suitcases' },
      { label: 'Ideal For', val: 'Airport Drops & Express' }
    ]
  }
];

export const Hero: React.FC<HeroProps> = ({ onExploreFleet, onInquireClick }) => {
  const [selectedCarIndex, setSelectedCarIndex] = useState(0);
  const activeCar = HERO_CARS[selectedCarIndex];

  return (
    <div className="relative bg-neutral-950 text-white overflow-hidden">
      
      {/* =========================================================================
          SECTION 1: BMW-STYLE CINEMATIC HERO SHOWCASE
          ========================================================================= */}
      <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-12 border-b border-neutral-800">
        
        {/* Subtle Ambient Studio Lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-amber-500/10 blur-[160px] pointer-events-none rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          
          {/* Top Banner Tag */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-neutral-800/80">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Official Surat Taxi & Outstation Fleet Service
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="font-mono text-white font-semibold">24/7 Surat Dispatch</span>
              <span className="text-neutral-700">•</span>
              <span>GPS Monitored</span>
              <span className="text-neutral-700">•</span>
              <span className="text-emerald-400 font-semibold">Fastag Ready</span>
            </div>
          </div>

          {/* Car Model Selector Tabs (BMW-like Model Switcher) */}
          <div className="pt-6 flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 sm:gap-3">
            {HERO_CARS.map((car, idx) => (
              <button
                key={car.id}
                type="button"
                onClick={() => setSelectedCarIndex(idx)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
                  idx === selectedCarIndex
                    ? 'bg-amber-400 text-neutral-950 border-amber-400 shadow-lg shadow-amber-400/20 scale-[1.02]'
                    : 'bg-neutral-900/80 hover:bg-neutral-800 text-slate-300 border-neutral-800 hover:text-white'
                }`}
              >
                {car.name}
              </button>
            ))}
          </div>

          {/* Main Visual Display (Hero Car + Bold Typography) */}
          <div className="relative py-6 md:py-10 flex flex-col items-center text-center">
            
            {/* Model Name & Category */}
            <div className="space-y-1 mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                {activeCar.category}
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase font-sans">
                {activeCar.name}
              </h2>
            </div>

            {/* Large Prominent Vehicle Image */}
            <div className="relative w-full max-w-4xl my-2 flex items-center justify-center">
              <div className="relative w-full aspect-[16/9] max-h-[360px] sm:max-h-[440px] rounded-2xl overflow-hidden bg-neutral-900/60 border border-neutral-800 shadow-2xl">
                <img
                  src={activeCar.image}
                  alt={`${activeCar.name} - Swastik Cab Surat`}
                  className="w-full h-full object-cover object-center transition-all duration-500 ease-out hover:scale-105"
                  loading="eager"
                  width="1200"
                  height="675"
                />
                
                {/* Floating Rate Tag */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-neutral-950/90 backdrop-blur-md border border-neutral-700/80 px-4 py-2 rounded-xl text-right shadow-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Tariff Rate</span>
                  <span className="text-lg sm:text-2xl font-black text-amber-400 font-mono">{activeCar.rate}</span>
                  <span className="text-[10px] text-slate-400 block">Min. {activeCar.minCommitment}</span>
                </div>
              </div>
            </div>

            {/* Quick Specs Floating Strip (BMW-style spec bar) */}
            <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-4">
              {activeCar.specs.map((spec, i) => (
                <div key={i} className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 text-center">
                  <span className="text-xs sm:text-sm font-bold text-white block truncate">{spec.val}</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block mt-0.5">{spec.label}</span>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
              <button
                type="button"
                onClick={onInquireClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-md transition-all active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
                <span>Book / Inquire on WhatsApp</span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-neutral-950" />
              </button>

              <a
                href={`tel:${SWASTIK_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider border border-neutral-700 transition-all active:scale-[0.99]"
              >
                <PhoneIcon className="w-4 h-4 text-amber-400" />
                <span>Call Surat Desk +91 91733 07039</span>
              </a>

              <button
                type="button"
                onClick={onExploreFleet}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-transparent hover:bg-neutral-900 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider border border-neutral-800 transition-all"
              >
                <span>View Full Rate Card</span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* =========================================================================
          SECTION 2: SHIFTED BELOW HERO (FIXED UPFRONT TARIFFS & VALUES)
          ========================================================================= */}
      <section className="relative py-16 md:py-20 bg-white text-neutral-950 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Official Surat Taxi & Outstation Fleet Service
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight leading-[1.15]">
              Fixed Upfront Tariffs. Pristine Cab. Zero Surge.
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              Travel comfortably between Surat, Mumbai Airport, Ahmedabad, and the Statue of Unity. Sanitized vehicles, background-checked chauffeurs, direct Fastag digital billing, and genuine 24/7 human dispatch.
            </p>
          </div>

          {/* 4 Clean Value Points Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
            
            <div className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-neutral-950">Doorstep Pickup Across Surat</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Adajan, Vesu, Ring Road, Varachha & Pal</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-neutral-950">Zero Surge Guarantee</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">No weather spikes or festival multipliers</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-neutral-950">Fastag Passthrough Billing</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">Transparent tolls verified with electronic receipts</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-start gap-3">
              <div className="p-1 rounded-md bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                <CheckIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-neutral-950">Commercial RTO Tourist Plates</h3>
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
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-sm transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
              <span>Instant WhatsApp Inquiry</span>
              <ArrowRightIcon className="w-3.5 h-3.5 text-neutral-950" />
            </a>

            <a
              href={`tel:${SWASTIK_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              <PhoneIcon className="w-4 h-4 text-amber-400" />
              <span>Call Surat Desk</span>
            </a>

            <button
              type="button"
              onClick={onExploreFleet}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-neutral-900 font-bold text-xs uppercase tracking-wider border border-slate-300 shadow-sm transition-all"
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
