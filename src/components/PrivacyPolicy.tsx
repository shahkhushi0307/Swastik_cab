import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SWASTIK_INFO } from '../lib/data';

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
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="border-b border-slate-200 pb-6 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md">
            Legal Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-neutral-950 mt-3 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            Last Updated: November 2026 • Swastik Cabs Taxi Service Surat
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed space-y-6">
          <section>
            <h2 className="text-lg font-bold text-neutral-950">1. Commitment to Rider Privacy</h2>
            <p>
              Swastik Cab ("we", "our", or "us") operates the website <code>https://swastikcab.com</code> and related chauffeur dispatch communication channels in Surat, Gujarat. We respect your personal privacy and handle your travel inquiry details strictly for arranging vehicle transport.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">2. Information We Collect</h2>
            <p>
              When you submit a trip inquiry or contact us via WhatsApp or Phone, we collect only necessary trip coordination details:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Contact Information:</strong> Your full name and mobile telephone number.</li>
              <li><strong>Trip Itinerary:</strong> Pickup address, drop destination, requested travel date, and preferred vehicle class (Sedan, SUV, Innova Crysta, or Tempo Traveller).</li>
              <li><strong>Corporate Billing Data (if applicable):</strong> Company legal name, GST number, and invoicing address for tax invoices.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">3. How Your Information Is Used</h2>
            <p>
              We use your contact and itinerary details solely to:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Calculate accurate distance tariffs and verify vehicle availability.</li>
              <li>Assign and dispatch an appropriate licensed chauffeur and vehicle.</li>
              <li>Transmit chauffeur contact and vehicle registration details prior to pickup.</li>
              <li>Issue digital GST-compliant tax invoices and receipts.</li>
            </ul>
            <p className="font-semibold text-neutral-900 mt-2">
              We never sell, rent, lease, or monetize your contact information to third-party advertising networks.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">4. Sharing with Chauffeurs & Operational Dispatch</h2>
            <p>
              Your contact number and pickup address are disclosed exclusively to your assigned driver and our Surat operations desk 60–90 minutes before scheduled trip departure to coordinate navigation.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">5. Data Retention & Security</h2>
            <p>
              Trip inquiry records are kept for accounting and tax audit compliance as required under Indian commercial regulations. We maintain technical safeguards to protect records against unauthorized access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">6. Contact Our Privacy Officer</h2>
            <p>
              If you wish to update or request deletion of your contact records, please contact our administrative desk:
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 text-slate-800">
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
