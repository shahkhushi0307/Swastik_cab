import React from 'react';
import { SWASTIK_INFO } from '../lib/data';
import { 
  SwastikBrandLogo, 
  WhatsAppIcon, 
  PhoneCallIcon,
  ArrowUpIcon as ArrowUp,
  MapPinIcon as MapPin,
  ClockIcon as Clock,
  MailIcon as Mail,
  PhoneIcon as Phone,
  ExternalLinkIcon,
  InvoiceIcon
} from './BrandIcons';

interface FooterProps {
  onNavClick: (page: string) => void;
  onOpenAuth: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, onOpenAuth }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-slate-300 border-t-4 border-amber-400">
      
      {/* Top Banner */}
      <div className="border-b border-neutral-800 bg-neutral-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              Immediate Dispatch Available
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Ready to Inquire Your Outstation or Airport Cab?
            </h3>
            <p className="text-slate-400 text-xs">
              Direct connection with our Surat operations desk. Transparent per-km rates with zero surge pricing.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${SWASTIK_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              <PhoneCallIcon className="w-3.5 h-3.5 text-neutral-900" />
              <span>Call +91 91733 07039</span>
            </a>

            <a
              href={SWASTIK_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 transition-colors shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* 5-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <SwastikBrandLogo className="w-10 h-10" />
              <div>
                <span className="font-black text-white text-base block">Swastik Cab</span>
                <span className="text-[10px] text-amber-400 font-bold">Official 24/7 Surat Taxi & Outstation Fleet</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Surat's verified chauffeur and outstation taxi service. Reliable airport drops to Mumbai and Ahmedabad with commercial tourist vehicles.
            </p>
            <address className="not-italic space-y-1.5 text-slate-400 pt-1 block">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>Road No. 1, Kashi Nagar, Dindoli, Surat, Gujarat 394210</span>
              </div>
              <div className="text-[11px] text-amber-300/90 pl-5">
                Dispatch Bays: Vesu • Adajan • Ring Road • STV Airport
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>24/7 Dispatch Desk</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href={`tel:${SWASTIK_INFO.phoneRaw}`} className="hover:text-white underline">
                  {SWASTIK_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href={`mailto:${SWASTIK_INFO.email}`} className="hover:text-white underline">
                  {SWASTIK_INFO.email}
                </a>
              </div>
            </address>
          </div>

          {/* Col 2: Fleet */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3">Our Fleet</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button type="button" onClick={() => onNavClick('fleet')} className="hover:text-amber-400 text-left">
                  Maruti Dzire / Etios (₹11/KM - 300 KM)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('fleet')} className="hover:text-amber-400 text-left">
                  Maruti Ertiga 7 Seater (₹15/KM - 300 KM)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('fleet')} className="hover:text-amber-400 text-left">
                  Kia Carens 7 Seater (₹16/KM - 300 KM)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('fleet')} className="hover:text-amber-400 text-left">
                  Toyota Innova Crysta (₹19/KM - 250 KM)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('fleet')} className="hover:text-amber-400 text-left">
                  Toyota Innova HyCross Luxury
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Routes */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3">Top Routes</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button type="button" onClick={() => onNavClick('routes')} className="hover:text-amber-400 text-left">
                  Surat to Mumbai Airport (BOM)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('routes')} className="hover:text-amber-400 text-left">
                  Surat to Ahmedabad Airport
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('routes')} className="hover:text-amber-400 text-left">
                  Surat to Statue of Unity (Kevadia)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('routes')} className="hover:text-amber-400 text-left">
                  Surat to Vadodara City
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('routes')} className="hover:text-amber-400 text-left">
                  Surat to Saputara Hill Station
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Services */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3">Services</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button type="button" onClick={() => onNavClick('tariffs')} className="hover:text-amber-400 text-left">
                  Local Hourly Rentals (4h / 8h / 12h)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('routes')} className="hover:text-amber-400 text-left">
                  Outstation One-Way & Round Trips
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('safety')} className="hover:text-amber-400 text-left">
                  Corporate Mobility & Invoicing
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('profile')} className="hover:text-amber-400 text-left">
                  Rider Profile & Settings
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenAuth} className="hover:text-amber-400 text-left">
                  Corporate Login / Sign Up
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Policies & Legal */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3">Legal & Trust</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button type="button" onClick={() => onNavClick('about')} className="hover:text-amber-400 text-left underline font-medium">
                  About Swastik Cab
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('contact')} className="hover:text-amber-400 text-left underline font-medium">
                  Contact & Dispatch Desk
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('privacy')} className="hover:text-amber-400 text-left underline">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('terms')} className="hover:text-amber-400 text-left underline">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('tariffs')} className="hover:text-amber-400 text-left">
                  Zero Surge Billing Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('safety')} className="hover:text-amber-400 text-left">
                  Chauffeur Verification Rules
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('admin')} className="hover:text-amber-400 text-left font-bold text-amber-300">
                  Fleet Admin Console
                </button>
              </li>
              <li>
                <a
                  href="https://bill-generator-alpha-self.vercel.app/admin/invoice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 text-left font-bold text-amber-300 flex items-center gap-1.5"
                >
                  <InvoiceIcon className="w-3.5 h-3.5 text-amber-400" />
                  <span>Bill & Invoice Generator</span>
                  <ExternalLinkIcon className="w-3 h-3 text-amber-400/80" />
                </a>
              </li>
              <li>
                <button type="button" onClick={() => onNavClick('404-test')} className="hover:text-amber-400 text-left">
                  404 Page Preview
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-900 bg-neutral-950 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © {currentYear} SWASTIK CAB (Surat). All Rights Reserved. Safe Ride • Happy Journey.
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <span>Surat</span> • <span>Mumbai</span> • <span>Ahmedabad</span> • <span>Vadodara</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-slate-300 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </footer>
  );
};
