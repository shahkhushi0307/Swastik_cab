import React from 'react';
import { SWASTIK_INFO } from '../lib/data';
import { ArrowLeftIcon } from './BrandIcons';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-lg mb-6 transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="border-b border-slate-200 pb-5 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded">
            Legal Compliance
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral-950 mt-2 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last Updated: November 2026 • Swastik Cab Taxi Service Surat
          </p>
        </div>

        <div className="max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-5">
          <section>
            <h2 className="text-sm font-bold text-neutral-950">1. Commitment to Rider Privacy</h2>
            <p className="mt-1">
              Swastik Cab operates the website <code>https://swastik-cab.vercel.app</code> and related chauffeur dispatch communication channels in Surat, Gujarat. We respect your personal privacy and handle your travel inquiry details strictly for arranging vehicle transport.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">2. Information We Collect</h2>
            <p className="mt-1">
              When you submit a trip inquiry or contact us via WhatsApp or Phone, we collect only necessary trip coordination details:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-1">
              <li><strong>Contact Information:</strong> Your full name and mobile telephone number.</li>
              <li><strong>Trip Itinerary:</strong> Pickup address, drop destination, requested travel date, and preferred vehicle class (Sedan, Ertiga, Kia Carens, or Innova Crysta).</li>
              <li><strong>Corporate Billing Data:</strong> Company name and GSTIN number for tax invoices.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">3. How Your Information Is Used</h2>
            <p className="mt-1">
              We use your contact and itinerary details solely to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-1">
              <li>Calculate accurate distance tariffs and verify vehicle availability.</li>
              <li>Assign and dispatch an appropriate licensed chauffeur and vehicle.</li>
              <li>Transmit chauffeur contact and vehicle registration details prior to pickup.</li>
              <li>Issue digital GST-compliant tax invoices and receipts.</li>
            </ul>
            <p className="font-semibold text-neutral-900 mt-1.5">
              We never sell, rent, or monetize your contact information to third-party advertising networks.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">4. Sharing with Chauffeurs & Operational Dispatch</h2>
            <p className="mt-1">
              Your contact number and pickup address are disclosed exclusively to your assigned driver and our Surat operations desk before scheduled trip departure to coordinate navigation.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">5. Contact Our Privacy Desk</h2>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1 text-slate-800 mt-2">
              <p><strong>Swastik Cab Operations Office</strong></p>
              <p>{SWASTIK_INFO.address}</p>
              <p>Email: <a href={`mailto:${SWASTIK_INFO.email}`} className="text-amber-700 underline">{SWASTIK_INFO.email}</a></p>
              <p>Phone: <a href={`tel:${SWASTIK_INFO.phoneRaw}`} className="text-amber-700 underline">{SWASTIK_INFO.phone}</a></p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
};
