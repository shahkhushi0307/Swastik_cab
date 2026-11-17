import React from 'react';
import { ProgrammaticRoutePage } from '../data/programmaticSeoPages';
import { ShieldCheckIcon, MapPinIcon } from './BrandIcons';

interface RouteDetailViewProps {
  route: ProgrammaticRoutePage;
  onGoHome: () => void;
}

export const RouteDetailView: React.FC<RouteDetailViewProps> = ({ route, onGoHome }) => {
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
          <span className="text-neutral-500">Routes</span>
          <span>/</span>
          <span className="text-amber-800 font-bold truncate">{route.origin} to {route.destination}</span>
        </nav>
      </div>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Hero Banner */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>●</span> Verified Highway Outstation Corridor
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-tight">
            {route.heading}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
            {route.subheading}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-neutral-100">
            <div className="bg-neutral-50 rounded-2xl p-3.5 border border-neutral-200/60">
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block">Distance</span>
              <span className="text-lg font-black text-neutral-950">~{route.distanceKm} km</span>
            </div>
            <div className="bg-neutral-50 rounded-2xl p-3.5 border border-neutral-200/60">
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block">Driving Time</span>
              <span className="text-lg font-black text-neutral-950">{route.durationHrs}</span>
            </div>
            <div className="bg-neutral-50 rounded-2xl p-3.5 border border-neutral-200/60">
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block">Surge Surcharge</span>
              <span className="text-lg font-black text-emerald-700">0% Guaranteed</span>
            </div>
            <div className="bg-neutral-50 rounded-2xl p-3.5 border border-neutral-200/60">
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block">Dispatched From</span>
              <span className="text-lg font-black text-amber-700">Doorstep Surat</span>
            </div>
          </div>
        </header>

        {/* Route Insights & Suitability */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Highway & Toll Details */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-4">
            <h2 className="text-lg font-black text-neutral-950 flex items-center gap-2">
              <MapPinIcon className="w-5 h-5 text-amber-600" />
              Highway Route &amp; Toll Details
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-700">
              <div>
                <span className="font-bold text-neutral-900 block mb-1">Highway Corridor:</span>
                <p className="bg-neutral-50 p-3 rounded-xl border border-neutral-200/60 font-mono text-xs text-neutral-800">
                  {route.highwayRoute}
                </p>
              </div>
              <div>
                <span className="font-bold text-neutral-900 block mb-1">Electronic Fastag Policy:</span>
                <p className="text-neutral-600 leading-relaxed">
                  {route.tollFastagDetails}
                </p>
              </div>
              <div>
                <span className="font-bold text-neutral-900 block mb-1">Recommended Fleet Model:</span>
                <p className="text-neutral-600 leading-relaxed">
                  {route.recommendedVehicle}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Route Highlights */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-4">
            <h2 className="text-lg font-black text-neutral-950 flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-amber-600" />
              Service Standards &amp; Safety
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
              {route.routeHighlights.map((hl, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-amber-600 font-bold mt-0.5">✓</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 Unique BLUF FAQs */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              Bottom Line Up Front (BLUF)
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-950">
              Frequently Asked Questions for {route.origin} to {route.destination}
            </h2>
          </div>

          <div className="space-y-4">
            {route.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-neutral-50 border border-neutral-200/60 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WhatsApp & Call Action Card */}
        <section className="rounded-3xl bg-neutral-950 p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-amber-400/20">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <span>●</span> Instant Highway Dispatch Desk Active
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Ready to book your {route.destination} cab?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Get an exact quotation on WhatsApp in under 60 seconds with 0% surge pricing guarantee.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openWhatsApp(`Hi Swastik Cab, I would like to book a cab for ${route.origin} to ${route.destination}.`)}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-sm tracking-wide shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              Book via WhatsApp
            </button>
            <a
              href="tel:+919173307039"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wide border border-white/20 transition-all"
            >
              Call +91 91733 07039
            </a>
          </div>
        </section>

      </div>
    </article>
  );
};
