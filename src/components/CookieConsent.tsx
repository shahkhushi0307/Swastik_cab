import React, { useState, useEffect } from 'react';
import { ShieldCheckIcon as ShieldCheck } from './BrandIcons';

interface CookieConsentProps {
  onLearnMore: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ onLearnMore }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('swastik_cookie_consent');
      if (!stored) {
        setIsVisible(true);
      }
    } catch (e) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('swastik_cookie_consent', 'accepted');
    } catch (e) {}
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem('swastik_cookie_consent', 'declined');
    } catch (e) {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-50 max-w-sm bg-neutral-950 text-white p-4 rounded-2xl shadow-2xl border border-neutral-800 text-xs space-y-3">
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-white">Privacy & Essential Storage</p>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            We use essential local storage to remember your route preferences and deliver secure navigation. Zero third-party behavioral ads.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="py-2 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-slate-300 font-semibold text-xs transition-colors"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={onLearnMore}
          className="text-[11px] text-amber-400 hover:underline px-1"
        >
          Policy
        </button>
      </div>
    </div>
  );
};
