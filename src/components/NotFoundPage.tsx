import React from 'react';
import { Home } from 'lucide-react';
import { SWASTIK_INFO } from '../lib/data';
import { SwastikBrandLogo, PhoneCallIcon } from './BrandIcons';

interface NotFoundProps {
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundProps> = ({ onGoHome }) => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-lg text-center space-y-6">
        
        <div className="flex justify-center">
          <SwastikBrandLogo className="w-14 h-14" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-5xl font-black text-amber-500 block">404</span>
          <h1 className="text-2xl font-black text-neutral-950">Destination Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The page or route you requested does not exist or has been relocated.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onGoHome}
            className="w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4 text-amber-400" />
            <span>Return to Homepage</span>
          </button>

          <a
            href={`tel:${SWASTIK_INFO.phoneRaw}`}
            className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-slate-300"
          >
            <PhoneCallIcon className="w-4 h-4 text-neutral-900" />
            <span>Call Surat Dispatch Desk</span>
          </a>
        </div>

        <p className="text-[11px] text-slate-400">
          Need immediate ride assistance? Reach us directly on WhatsApp at +91 91733 07039.
        </p>

      </div>
    </div>
  );
};
