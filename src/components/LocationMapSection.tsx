import React from 'react';
import { motion } from 'framer-motion';
import { SWASTIK_INFO } from '../lib/data';
import { WhatsAppIcon, PhoneIcon, MapPinIcon, ExternalLinkIcon, StarIcon } from './BrandIcons';

export const LocationMapSection: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded">
            Our Official Location
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
            Visit Swastik Cab Dispatch Office in Surat
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Headquartered in Deladva Gam, Surat. Fast vehicle dispatch to Dindoli, Ring Road, Vesu, and Adajan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Office Address & Contact Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 bg-white rounded-xl p-6 border border-slate-200 shadow-2xs flex flex-col justify-between"
          >
            <div className="space-y-5">
              
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Headquarters Address</span>
                <div className="flex items-start gap-2.5">
                  <span className="p-2 rounded bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                    <MapPinIcon className="w-4 h-4 text-amber-700" />
                  </span>
                  <div>
                    <h3 className="font-bold text-neutral-950 text-base leading-snug">
                      Swastik Cab Taxi Service
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {SWASTIK_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Hours & Dispatch Status */}
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700">Dispatch Desk:</span>
                  <span className="text-emerald-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Open 24/7 (Always Live)
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Operating Regions:</span>
                  <span className="font-semibold text-neutral-900">Surat & All Gujarat</span>
                </div>
              </div>

              {/* Direct Dial & Map Action Buttons */}
              <div className="space-y-2 pt-1">
                <a
                  href={SWASTIK_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs uppercase tracking-wider border border-amber-300 transition-colors"
                >
                  <StarIcon className="w-4 h-4 text-amber-700" />
                  <span>Rate Swastik Cab on Google</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 ml-1 text-amber-700" />
                </a>

                <a
                  href={SWASTIK_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-2xs transition-colors"
                >
                  <MapPinIcon className="w-4 h-4 text-neutral-950" />
                  <span>Open in Google Maps App</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 ml-1" />
                </a>

                <a
                  href={`tel:${SWASTIK_INFO.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-amber-400" />
                  <span>Call Desk: {SWASTIK_INFO.phone}</span>
                </a>

                <a
                  href={SWASTIK_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-slate-300 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp Inquiry Desk</span>
                </a>
              </div>

            </div>

            <p className="text-[11px] text-slate-400 pt-4 mt-4 border-t border-slate-100">
              Pickups arranged from all Surat railway stations, Surat Airport (STV), and residential societies.
            </p>
          </motion.div>

          {/* Right: Embedded Google Map */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-white rounded-xl p-2 border border-slate-200 shadow-2xs overflow-hidden min-h-[360px] flex flex-col"
          >
            <div className="w-full h-full rounded-lg overflow-hidden relative border border-slate-100 flex-1 min-h-[350px]">
              <iframe
                title="Swastik Cab Office Location on Google Maps"
                src="https://maps.google.com/maps?q=Maa+Anandi+Township+Royal+Star+Township+Maa+Krupa+Society+Deladva+Gam+Surat+Gujarat+394210&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '350px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
