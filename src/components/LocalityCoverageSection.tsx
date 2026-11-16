import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  WEST_SOUTHWEST_LOCALITIES, 
  EAST_NORTH_INDUSTRIAL_LOCALITIES, 
  OUTSTATION_CORRIDORS, 
  VOICE_AEO_FAQS,
  LocalityItem,
  OutstationRouteItem,
  VoiceFaqItem
} from '../data/seoKeywords';

type ActiveTab = 'westSouthWest' | 'eastIndustrial' | 'airportsOutstation' | 'voiceFaq';

export const LocalityCoverageSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('westSouthWest');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const openWhatsApp = (queryText: string) => {
    const encoded = encodeURIComponent(queryText);
    window.open(`https://wa.me/919173307039?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const filteredWestSouthWest = WEST_SOUTHWEST_LOCALITIES.filter((item: LocalityItem) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.landmark.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEastIndustrial = EAST_NORTH_INDUSTRIAL_LOCALITIES.filter((item: LocalityItem) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.landmark.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOutstation = OUTSTATION_CORRIDORS.filter((item: OutstationRouteItem) =>
    item.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.highlight.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFaqs = VOICE_AEO_FAQS.filter((faq: VoiceFaqItem) =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.blufAnswer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="coverage" className="py-20 bg-[#F7F5EE] border-t border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold tracking-wider uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            Surat &amp; Outstation Authority Network
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
            360° Locality &amp; Highway Directory
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
            Direct doorstep dispatch across every Surat residential enclave, GIDC industrial zone, airport terminal, and high-velocity outstation corridor.
          </p>
        </div>

        {/* Search Bar & Tab Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          
          {/* 4 Tabs */}
          <div className="w-full sm:w-auto flex flex-wrap items-center gap-2 p-1.5 bg-neutral-900/5 rounded-2xl border border-neutral-200">
            <button
              onClick={() => setActiveTab('westSouthWest')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'westSouthWest'
                  ? 'bg-neutral-900 text-amber-400 shadow-md'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-900/5'
              }`}
            >
              West &amp; South-West ({WEST_SOUTHWEST_LOCALITIES.length})
            </button>
            <button
              onClick={() => setActiveTab('eastIndustrial')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'eastIndustrial'
                  ? 'bg-neutral-900 text-amber-400 shadow-md'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-900/5'
              }`}
            >
              East &amp; GIDC Zones ({EAST_NORTH_INDUSTRIAL_LOCALITIES.length})
            </button>
            <button
              onClick={() => setActiveTab('airportsOutstation')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'airportsOutstation'
                  ? 'bg-neutral-900 text-amber-400 shadow-md'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-900/5'
              }`}
            >
              Airports &amp; Outstation ({OUTSTATION_CORRIDORS.length})
            </button>
            <button
              onClick={() => setActiveTab('voiceFaq')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'voiceFaq'
                  ? 'bg-neutral-900 text-amber-400 shadow-md'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-900/5'
              }`}
            >
              Voice AEO FAQs ({VOICE_AEO_FAQS.length})
            </button>
          </div>

          {/* Quick Search */}
          <div className="w-full sm:w-72 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search area, landmark, route..."
              className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-sm"
            />
            <svg
              className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-neutral-400 hover:text-neutral-700 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: West & South-West Surat */}
          {activeTab === 'westSouthWest' && (
            <motion.div
              key="west"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredWestSouthWest.map((loc, idx) => (
                <div
                  key={idx}
                  onClick={() => openWhatsApp(loc.whatsappQuery)}
                  className="group bg-white rounded-2xl p-5 border border-neutral-200/80 hover:border-amber-400 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-neutral-900 group-hover:text-amber-700 transition-colors">
                        {loc.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        ⚡ {loc.pickupTime}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 line-clamp-2 mb-3">
                      <span className="font-semibold text-neutral-800">Landmarks:</span> {loc.landmark}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 font-medium">
                    <span className="capitalize text-neutral-500">📍 Surat Hub</span>
                    <span className="text-amber-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                      Book Pickup →
                    </span>
                  </div>
                </div>
              ))}
              {filteredWestSouthWest.length === 0 && (
                <div className="col-span-full text-center py-12 text-neutral-500 text-sm">
                  No areas found matching "{searchQuery}". Try searching for Adajan, Vesu, Pal, or Piplod.
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: East, North & Industrial GIDC */}
          {activeTab === 'eastIndustrial' && (
            <motion.div
              key="east"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredEastIndustrial.map((loc, idx) => (
                <div
                  key={idx}
                  onClick={() => openWhatsApp(loc.whatsappQuery)}
                  className="group bg-white rounded-2xl p-5 border border-neutral-200/80 hover:border-amber-400 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-neutral-900 group-hover:text-amber-700 transition-colors">
                        {loc.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        ⚡ {loc.pickupTime}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 line-clamp-2 mb-3">
                      <span className="font-semibold text-neutral-800">Key Focus:</span> {loc.landmark}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 font-medium">
                    <span className="capitalize text-neutral-500">🏭 GIDC &amp; Industrial</span>
                    <span className="text-amber-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                      Book Dispatch →
                    </span>
                  </div>
                </div>
              ))}
              {filteredEastIndustrial.length === 0 && (
                <div className="col-span-full text-center py-12 text-neutral-500 text-sm">
                  No industrial areas found matching "{searchQuery}". Try searching for Varachha, Katargam, Pandesara, or Sachin.
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: Airports & High-Velocity Outstation Corridors */}
          {activeTab === 'airportsOutstation' && (
            <motion.div
              key="outstation"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredOutstation.map((route, idx) => (
                <div
                  key={idx}
                  onClick={() => openWhatsApp(route.whatsappQuery)}
                  className="group bg-white rounded-2xl p-5 border border-neutral-200/80 hover:border-amber-400 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-neutral-900 group-hover:text-amber-700 transition-colors">
                        {route.destination}
                      </h3>
                      <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        {route.approxDuration}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-500 mb-2">
                      Highway Distance: <span className="font-semibold text-neutral-800">{route.distance}</span>
                    </div>
                    <p className="text-xs text-neutral-600 line-clamp-2 mb-3">
                      {route.highlight}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 font-medium">
                    <span className="text-emerald-700 font-semibold">✓ Zero Surge Guaranteed</span>
                    <span className="text-amber-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                      Book Route →
                    </span>
                  </div>
                </div>
              ))}
              {filteredOutstation.length === 0 && (
                <div className="col-span-full text-center py-12 text-neutral-500 text-sm">
                  No routes found matching "{searchQuery}". Try searching for Mumbai, Ahmedabad, or Statue of Unity.
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 4: Voice AEO FAQs (12 BLUF Answers) */}
          {activeTab === 'voiceFaq' && (
            <motion.div
              key="faqs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl mx-auto space-y-3"
            >
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-neutral-200/90 overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-neutral-50/80 transition-colors"
                    >
                      <span className="text-sm sm:text-base font-bold text-neutral-900">
                        {faq.question}
                      </span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 hidden sm:inline-block">
                          {faq.category}
                        </span>
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-transform ${isOpen ? 'rotate-180 bg-neutral-900 text-amber-400' : 'bg-neutral-100 text-neutral-700'}`}>
                          ▼
                        </span>
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-neutral-100 bg-[#FCFBF8]">
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                          {faq.blufAnswer}
                        </p>
                        <div className="mt-3 flex items-center justify-end">
                          <button
                            onClick={() => openWhatsApp(faq.whatsappQuery)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800"
                          >
                            <span>Ask Swastik Dispatch on WhatsApp</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              {filteredFaqs.length === 0 && (
                <div className="text-center py-12 text-neutral-500 text-sm">
                  No FAQs found matching "{searchQuery}".
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>

        {/* Bottom Fast Action Banner */}
        <div className="mt-14 rounded-3xl bg-neutral-950 p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-amber-400/20">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <span>●</span> 24/7 Surat Chauffeur Dispatch Active
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Need a cab from any Surat area or highway station right now?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Average pickup time is 10–15 mins across Adajan, Vesu, Pal, Katargam, and Varachha. Fixed rates with zero surge guaranteed.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openWhatsApp('Hi Swastik Cab, I need an urgent cab pickup in Surat.')}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-sm tracking-wide shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              Instant WhatsApp Booking
            </button>
            <a
              href="tel:+919173307039"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wide border border-white/20 transition-all"
            >
              Call +91 91733 07039
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
