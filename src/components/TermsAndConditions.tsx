import React from 'react';
import { ArrowLeftIcon } from './BrandIcons';

interface TermsAndConditionsProps {
  onBack: () => void;
}

export const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({ onBack }) => {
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
            Customer Agreement
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral-950 mt-2 tracking-tight">
            Terms & Conditions of Carriage
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Governing all passenger transport services provided by Swastik Cab (Surat)
          </p>
        </div>

        <div className="max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-5">
          <section>
            <h2 className="text-sm font-bold text-neutral-950">1. Nature of Service & Booking Confirmation</h2>
            <p className="mt-1">
              Swastik Cab provides licensed commercial taxi and outstation transportation services originating primarily from Surat and surrounding South Gujarat regions. Inquiries submitted through our website or WhatsApp become confirmed bookings only after operational review and explicit confirmation by our Surat dispatch desk.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">2. Tariff Calculation & Minimum Kilometer Commitment</h2>
            <ul className="list-disc pl-5 space-y-1 mt-1">
              <li><strong>Outstation Trips:</strong> Sedan (Dzire/Etios), Ertiga, and Kia Carens carry a daily minimum of 300 KM per calendar day. Innova Crysta carries a minimum of 250 KM per calendar day.</li>
              <li><strong>Local Surat City Rentals:</strong> Flat package pricing applies for agreed blocks of hours and kilometers (4 hrs / 40 km, 8 hrs / 80 km, 12 hrs / 120 km). Excess KM and hours are billed according to tariff rate card.</li>
              <li><strong>Kilometer Measurement:</strong> Distance is calculated garage-to-garage from our Surat dispatch point.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">3. Tolls, Parking, and Interstate Border Taxes</h2>
            <p className="mt-1">
              All national highway tolls (via Fastag), municipal parking tickets, and interstate entry permits are not included in the base per-km vehicle rate and are billed directly at actual pass-through cost.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">4. Driver Allowance (DA)</h2>
            <p className="mt-1">
              A standard driver allowance of ₹300 per day/night applies for outstation journeys and is billed separately.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">5. Cancellation Policy</h2>
            <p className="mt-1">
              Zero cancellation fee applies if notified at least 3 hours prior to scheduled departure. Flight delays at Mumbai CSIA or Ahmedabad airport are accommodated without penalty when reported promptly.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-neutral-950">6. Jurisdiction</h2>
            <p className="mt-1">
              Any legal disputes arising from carriage contracts with Swastik Cab shall be subject exclusively to the jurisdiction of the competent courts of Surat, Gujarat, India.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
};
