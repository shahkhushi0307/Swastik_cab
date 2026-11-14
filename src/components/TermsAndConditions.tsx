import React from 'react';
import { ArrowLeft } from 'lucide-react';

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
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="border-b border-slate-200 pb-6 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md">
            Customer Agreement
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-neutral-950 mt-3 tracking-tight">
            Terms & Conditions of Carriage
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            Governing all passenger transport services provided by Swastik Cab (Surat)
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed space-y-6">
          <section>
            <h2 className="text-lg font-bold text-neutral-950">1. Nature of Service & Booking Confirmation</h2>
            <p>
              Swastik Cab provides licensed chauffeur-driven commercial taxi and outstation transportation services originating primarily from Surat and surrounding South Gujarat regions. Inquiries submitted through our website or WhatsApp become confirmed bookings only after operational review and explicit confirmation by our Surat dispatch desk.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">2. Tariff Calculation & Minimum Kilometer Commitment</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Outstation Trips:</strong> Billed at a minimum of 300 kilometers per calendar day (12:00 AM midnight to 11:59 PM). Any mileage exceeding the daily aggregate allowance will be charged at the agreed vehicle per-kilometer tariff rate.</li>
              <li><strong>Local Surat City Rentals:</strong> Flat package pricing applies for the agreed block of hours and kilometers (e.g., 4 hrs / 40 km, 8 hrs / 80 km). Kilometers and hours in excess of the chosen package are billed as per the schedule on our tariffs page.</li>
              <li><strong>Kilometer Measurement:</strong> Mileage is tracked garage-to-garage from our Surat dispatch point.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">3. Tolls, Parking, and Interstate Border Taxes</h2>
            <p>
              Unless explicitly negotiated as an "all-inclusive" corporate contract, all national highway tolls (via Fastag), municipal entry fees, airport parking tickets, and inter-state permits (e.g., entering Maharashtra or Rajasthan) are the responsibility of the passenger and billed at actual pass-through cost.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">4. Driver Night Allowance</h2>
            <p>
              A standard driver allowance of ₹300 per night applies for any outstation journey where the chauffeur stays overnight outside Surat municipal boundaries between 10:00 PM and 6:00 AM.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">5. Passenger Conduct & Luggage Policy</h2>
            <p>
              To maintain the highest hygiene and safety standards for all subsequent passengers:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Smoking, consuming alcohol, and using prohibited substances inside our vehicles are strictly illegal under Gujarat state law and strictly prohibited.</li>
              <li>Carrying hazardous, flammable, or contraband materials is forbidden.</li>
              <li>Luggage must fit safely inside the vehicle boot or designated overhead luggage carriers without obstructing driver visibility.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">6. Cancellation & Modification Policy</h2>
            <p>
              We operate an open, rider-friendly cancellation policy:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Zero cancellation fees apply if informed at least 3 hours prior to scheduled departure.</li>
              <li>In the event of flight delays or cancellations at Mumbai CSIA or Ahmedabad airport, we will re-coordinate your pickup without extra charge provided you notify our desk promptly.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-neutral-950">7. Jurisdiction</h2>
            <p>
              Any disputes or legal proceedings arising from carriage contracts with Swastik Cab shall be subject exclusively to the jurisdiction of the competent courts of Surat, Gujarat, India.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
};
