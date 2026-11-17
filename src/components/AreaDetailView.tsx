import React from 'react';
import { ProgrammaticAreaPage } from '../data/programmaticSeoPages';
import { ShieldCheckIcon, MapPinIcon } from './BrandIcons';

interface AreaDetailViewProps {
  area: ProgrammaticAreaPage;
  onGoHome: () => void;
  onNavigateToRoute?: (slug: string) => void;
}

export const AreaDetailView: React.FC<AreaDetailViewProps> = ({ area, onGoHome }) => {
  const openWhatsApp = (query: string) => {
    const url = 'https://wa.me/919173307039?text=' + encodeURIComponent(query);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="pt-28 pb-20 bg-[#F7F5EE] min-h-screen text-neutral-900">
      {/* Breadcrumb & Navigation */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-xs font-semibold text-neutral-600">
          <button onClick={onGoHome} className="hover:text-amber-700 transition-colors">
            Home
          </button>
          <span>/</span>
          <span className="text-neutral-500">Areas</span>
          <span>/</span>
          <span className="text-amber-800 font-bold truncate">{area.areaName}</span>
        </nav>
      </div>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Hero Banner */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>●</span> Verified Doorstep Dispatch Hub
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-tight">
            Best Cab Service in {area.areaName} — 24/7 Taxi & Airport Pickup
          </h1>
          
          {/* BLUF AI Mode Answer Box for Search Engines */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F5EE] border border-amber-500/30 text-neutral-800 text-sm sm:text-base leading-relaxed font-medium">
            <span className="font-bold text-amber-900 block mb-1">⚡ Instant Local Summary (BLUF):</span>
            Swastik Cab provides guaranteed 24/7 taxi booking in {area.areaName} with average pickup in {area.averagePickupMins}. 
            All rides feature 0% surge pricing, commercial verified chauffeurs, sanitized sedans & 7-seater SUVs, and seamless outstation drops to Mumbai, Ahmedabad, and Surat Airport (STV).
          </div>

          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed pt-2">
            {area.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => openWhatsApp(`Hi Swastik Cab, I need to book a cab in ${area.areaName}.`)}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-xs sm:text-sm tracking-wide shadow-md transition-all"
            >
              Book Cab in {area.areaName}
            </button>
            <a
              href="tel:+919173307039"
              className="px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm tracking-wide transition-all"
            >
              Call Chauffeur Dispatch
            </a>
          </div>
        </header>

        {/* Local Dispatch Intelligence & Coverage */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <MapPinIcon className="w-4 h-4 text-amber-600" />
              <span>Doorstep Pickup Speed</span>
            </div>
            <div className="text-2xl font-black text-neutral-950">{area.averagePickupMins}</div>
            <p className="text-xs text-neutral-600 leading-normal">
              Active chauffeur patrols ready for urgent local or airport departure in {area.areaName}.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <ShieldCheckIcon className="w-4 h-4 text-amber-600" />
              <span>Surge Pricing Guarantee</span>
            </div>
            <div className="text-2xl font-black text-neutral-950">0% Surge Always</div>
            <p className="text-xs text-neutral-600 leading-normal">
              Fixed, itemized tariffs regardless of monsoon rains, midnight hours, or festive rush.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Hub Classification</span>
            </div>
            <div className="text-2xl font-black text-neutral-950 capitalize">{area.category} Hub</div>
            <p className="text-xs text-neutral-600 leading-normal">
              Full coverage across premium residential societies, corporate offices, and transit points.
            </p>
          </div>
        </section>

        {/* Key Landmarks Covered */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-neutral-950 tracking-tight">
            Key Landmarks & Pickup Points in {area.areaName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {area.landmarks.map((landmark, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#F7F5EE] border border-amber-900/10 text-xs font-semibold text-neutral-800 flex items-center gap-2">
                <span className="text-amber-600 font-bold">📍</span>
                <span>{landmark}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Intercity Routes from this Area */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-neutral-950 tracking-tight">
            Top Outstation & Airport Transfers from {area.areaName}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Direct doorstep departures with guaranteed sanitized cabs and actual Fastag toll billing:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {area.popularDropDestinations.map((dest, idx) => (
              <button
                key={idx}
                onClick={() => openWhatsApp(`Hi Swastik Cab, I want to book a cab from ${area.areaName} to ${dest}.`)}
                className="p-3.5 rounded-xl border border-neutral-200 bg-white hover:border-amber-400 hover:bg-amber-50/50 text-left transition-all text-xs font-bold text-neutral-900 flex items-center justify-between group"
              >
                <span>{dest}</span>
                <span className="text-amber-600 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions (FAQPage Schema Compliant) */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">Help & Answers</div>
            <h2 className="text-lg sm:text-2xl font-black text-neutral-950 tracking-tight">
              Frequently Asked Questions about Cabs in {area.areaName}
            </h2>
          </div>

          <div className="space-y-4">
            {area.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-[#F7F5EE] border border-neutral-200/80 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Back Link */}
        <div className="pt-4 text-center">
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-700 hover:text-amber-800 transition-colors"
          >
            <span>← Back to Swastik Cab Home Directory</span>
          </button>
        </div>

      </div>
    </article>
  );
};
