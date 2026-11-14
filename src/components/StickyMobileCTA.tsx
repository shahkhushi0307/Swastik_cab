import React from 'react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneCallIcon } from './BrandIcons';

interface StickyMobileCTAProps {
  onInquireClick: () => void;
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({ onInquireClick }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-300 p-2.5 shadow-2xl">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${SWASTIK_INFO.phoneRaw}`}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider active:scale-95 transition-transform"
        >
          <PhoneCallIcon className="w-4 h-4 text-amber-400" />
          <span>Call Desk</span>
        </a>

        <button
          type="button"
          onClick={onInquireClick}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 active:scale-95 transition-transform"
        >
          <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
          <span>Inquire</span>
        </button>
      </div>
    </div>
  );
};
