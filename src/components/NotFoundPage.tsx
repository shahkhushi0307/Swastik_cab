import React from 'react';
import { motion } from 'framer-motion';
import { SWASTIK_INFO } from '../lib/data';
import { 
  SwastikBrandLogo, 
  PhoneCallIcon, 
  HomeIcon as Home, 
  WhatsAppIcon,
  ShieldCheckIcon
} from './BrandIcons';

interface NotFoundProps {
  onGoHome: () => void;
  onNavigate?: (page: string) => void;
}

export const NotFoundPage: React.FC<NotFoundProps> = ({ onGoHome, onNavigate }) => {
  const quickLinks = [
    { label: "Fleet Showroom", target: "fleet" },
    { label: "Outstation Corridors", target: "routes" },
    { label: "Surat City Tariffs", target: "tariffs" },
    { label: "Verified Safety", target: "safety" },
    { label: "Customer FAQs", target: "faqs" }
  ];

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 min-h-screen bg-[#F7F5EE] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-2xl w-full bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-8 relative overflow-hidden"
      >
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

        {/* Brand Badge */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="relative">
            <SwastikBrandLogo className="w-16 h-16 sm:w-20 sm:h-20 hover:scale-105 transition-transform" />
            <div className="absolute -bottom-1 -right-1 bg-amber-400 text-neutral-950 text-[10px] font-black px-1.5 py-0.5 rounded-full border border-white">
              24/7
            </div>
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full">
            Route Not Found • Error 404
          </span>
        </div>

        {/* 404 Hero Display */}
        <div className="space-y-3">
          <div className="font-mono text-6xl sm:text-7xl font-black text-neutral-950 tracking-tighter">
            4<span className="text-amber-500">0</span>4
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight">
            Looks Like You've Taken an Unmapped Turn
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
            The page or route corridor you requested does not exist or has been relocated. Let our dispatch desk get your travel plans back on track.
          </p>
        </div>

        {/* Direct Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onGoHome}
            className="w-full py-3.5 px-6 rounded-2xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md"
          >
            <Home className="w-4 h-4 text-amber-400" />
            <span>Return to Homepage</span>
          </motion.button>

          <motion.a
            whileTap={{ scale: 0.98 }}
            href={`https://wa.me/919173307039?text=${encodeURIComponent(
              "Hello Swastik Cab, I landed on an unmapped page and need assistance booking a cab in Surat."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Instant WhatsApp Desk</span>
          </motion.a>
        </div>

        {/* Quick Nav Corridor Links */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <span className="text-xs uppercase tracking-wider font-bold text-slate-400 block">
            Popular Navigation Corridors
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {quickLinks.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate(link.target);
                  } else {
                    onGoHome();
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-[#F7F5EE] hover:bg-amber-100 text-neutral-900 font-semibold text-xs border border-slate-200 hover:border-amber-400 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phone Call Dispatch Footer */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2 text-slate-700 font-medium text-left">
            <ShieldCheckIcon className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Need an immediate doorstep pickup in Surat?</span>
          </div>
          <a
            href={`tel:${SWASTIK_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-neutral-950 font-extrabold border border-slate-300 text-xs shrink-0 transition-colors shadow-2xs"
          >
            <PhoneCallIcon className="w-3.5 h-3.5 text-neutral-900" />
            <span>Call +91 91733 07039</span>
          </a>
        </div>

      </motion.div>
    </div>
  );
};
