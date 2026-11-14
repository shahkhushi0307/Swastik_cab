import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const DirectInquirySection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [serviceType, setServiceType] = useState('Outstation Trip');
  const [notes, setNotes] = useState('');

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Honeypot field for bot/spam protection
  const [botField, setBotField] = useState('');

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Please provide your full name.';
    if (!phone.trim()) {
      errors.phone = 'Please provide your contact phone number.';
    } else if (!/^[0-9+ -]{10,14}$/.test(phone.trim())) {
      errors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!pickup.trim()) errors.pickup = 'Please provide a pickup location.';
    if (!destination.trim()) errors.destination = 'Please provide a drop location.';
    if (!travelDate) errors.travelDate = 'Please select your intended travel date.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Spam / bot check: if honeypot is filled, abort silently
    if (botField) {
      console.warn('Spam submission detected and blocked.');
      return;
    }

    if (!validate()) return;

    // Analytics event
    if (typeof (window as any).swastikAnalytics !== 'undefined') {
      (window as any).swastikAnalytics.track('inquiry_submitted', { service: serviceType });
    }

    const message = `Hello Swastik Cab, I want to inquire about a taxi service.%0A%0A*Name:* ${encodeURIComponent(name.trim())}%0A*Phone:* ${encodeURIComponent(phone.trim())}%0A*Pickup:* ${encodeURIComponent(pickup.trim())}%0A*Destination:* ${encodeURIComponent(destination.trim())}%0A*Date:* ${encodeURIComponent(travelDate)}%0A*Service:* ${encodeURIComponent(serviceType)}%0A*Details:* ${encodeURIComponent(notes.trim() || 'None')}`;

    setIsSubmitted(true);
    window.open(`https://wa.me/919173307039?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="inquiry" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md">
            Direct WhatsApp Inquiry
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
            Request Tariff & Vehicle Availability
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Fill in your trip details below. Your request will open immediately in WhatsApp for direct human dispatch confirmation.
          </p>
        </div>

        {isSubmitted && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Inquiry prepared successfully!</p>
              <p className="mt-0.5">Your browser opened WhatsApp. If it did not open automatically, <a href="https://wa.me/919173307039" target="_blank" rel="noopener noreferrer" className="underline font-bold">click here to chat directly</a>.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          
          {/* Honeypot for spam protection (hidden from humans) */}
          <div className="hidden" aria-hidden="true">
            <label>
              Leave this empty
              <input 
                type="text" 
                value={botField} 
                onChange={(e) => setBotField(e.target.value)} 
                tabIndex={-1} 
                autoComplete="off" 
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="client-name">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                id="client-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                }}
                placeholder="e.g. Rajesh Patel"
                className={`w-full p-3 rounded-xl border text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 ${
                  formErrors.name ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:ring-amber-200'
                }`}
              />
              {formErrors.name && (
                <p className="text-red-600 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="client-phone">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="client-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
                }}
                placeholder="e.g. 98765 43210"
                className={`w-full p-3 rounded-xl border text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 ${
                  formErrors.phone ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:ring-amber-200'
                }`}
              />
              {formErrors.phone && (
                <p className="text-red-600 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="pickup-loc">
                Pickup Location <span className="text-red-500">*</span>
              </label>
              <input
                id="pickup-loc"
                type="text"
                value={pickup}
                onChange={(e) => {
                  setPickup(e.target.value);
                  if (formErrors.pickup) setFormErrors({ ...formErrors, pickup: '' });
                }}
                placeholder="e.g. Adajan, Surat"
                className={`w-full p-3 rounded-xl border text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 ${
                  formErrors.pickup ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:ring-amber-200'
                }`}
              />
              {formErrors.pickup && (
                <p className="text-red-600 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.pickup}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="drop-loc">
                Drop Destination <span className="text-red-500">*</span>
              </label>
              <input
                id="drop-loc"
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (formErrors.destination) setFormErrors({ ...formErrors, destination: '' });
                }}
                placeholder="e.g. Mumbai Airport Terminal 2"
                className={`w-full p-3 rounded-xl border text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 ${
                  formErrors.destination ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:ring-amber-200'
                }`}
              />
              {formErrors.destination && (
                <p className="text-red-600 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.destination}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="travel-date">
                Travel Date <span className="text-red-500">*</span>
              </label>
              <input
                id="travel-date"
                type="date"
                value={travelDate}
                onChange={(e) => {
                  setTravelDate(e.target.value);
                  if (formErrors.travelDate) setFormErrors({ ...formErrors, travelDate: '' });
                }}
                className={`w-full p-3 rounded-xl border text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 ${
                  formErrors.travelDate ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:ring-amber-200'
                }`}
              />
              {formErrors.travelDate && (
                <p className="text-red-600 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.travelDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="service-type">
                Service Type
              </label>
              <select
                id="service-type"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
              >
                <option value="Outstation Trip">Outstation Trip</option>
                <option value="Airport Transfer (Mumbai / Ahmedabad)">Airport Transfer (Mumbai / Ahmedabad)</option>
                <option value="Local Hourly Rental (Surat)">Local Hourly Rental (Surat)</option>
                <option value="Corporate / Event Fleet">Corporate / Event Fleet</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="extra-notes">
              Additional Details (Passengers, Preferred Car, Pickup Time)
            </label>
            <textarea
              id="extra-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Need Innova Crysta for 4 adults with 4 large suitcases. Pickup at 4:00 AM."
              className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
            <span>Send Inquiry on WhatsApp</span>
            <Send className="w-3.5 h-3.5 ml-1" />
          </button>

          <p className="text-[11px] text-slate-500 text-center">
            This inquiry form connects directly to our Surat operations desk via WhatsApp. No payment is required to check availability.
          </p>

        </form>

      </div>
    </section>
  );
};
