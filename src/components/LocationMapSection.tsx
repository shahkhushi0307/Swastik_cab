import React from 'react';
import { MapPin, Navigation, Phone, ExternalLink } from 'lucide-react';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon } from './BrandIcons';

export const LocationMapSection: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-3 py-1 rounded-md">
            Our Official Location
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
            Visit Swastik Cab Dispatch Office in Surat
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Headquartered in Deladva Gam, Surat. Fast vehicle dispatch to Dindoli, Ring Road, Vesu, and Adajan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Office Address & Contact Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Headquarters Address</span>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-black text-neutral-950 text-base leading-snug">
                      Swastik Cab Taxi Service
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {SWASTIK_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Hours & Dispatch Status */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700">Dispatch Desk:</span>
                  <span className="text-emerald-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Open 24/7 (Always Live)
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Operating Regions:</span>
                  <span className="font-semibold text-neutral-900">Surat & All Gujarat</span>
                </div>
              </div>

              {/* Direct Dial & Map Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={SWASTIK_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider border border-amber-500 shadow-sm transition-all"
                >
                  <Navigation className="w-4 h-4 text-neutral-950" />
                  <span>Open in Google Maps App</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>

                <a
                  href={`tel:${SWASTIK_INFO.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Desk: {SWASTIK_INFO.phone}</span>
                </a>

                <a
                  href={SWASTIK_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-slate-300 transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp Inquiry Desk</span>
                </a>
              </div>

            </div>

            <p className="text-[11px] text-slate-400 pt-4 mt-4 border-t border-slate-100">
              Pickups arranged from all Surat railway stations, Surat International Airport (STV), and residential societies.
            </p>
          </div>

          {/* Right: Embedded Interactive Google Map */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-3 border border-slate-200 shadow-sm overflow-hidden min-h-[380px] flex flex-col">
            <div className="w-full h-full rounded-2xl overflow-hidden relative border border-slate-100 flex-1 min-h-[360px]">
              <iframe
                title="Swastik Cab Office Location on Google Maps"
                src="https://maps.google.com/maps?q=Maa+Anandi+Township+Royal+Star+Township+Maa+Krupa+Society+Deladva+Gam+Surat+Gujarat+394210&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '360px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
