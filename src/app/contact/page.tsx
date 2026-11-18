import { PhoneCallIcon, MapPinIcon, ClockIcon, WhatsAppIcon, MailIcon } from '@/components/BrandIcons';

export const metadata = {
  title: 'Contact Swastik Cab (Swastik Cabs Surat) — 24/7 Booking Desk & Operations',
  description:
    'Contact Swastik Cab (Swastik Cabs Surat) 24/7 hotline at +91 91733 07039. Office address: Road No. 1, Kashi Nagar, Dindoli, Surat, Gujarat 394210. Doorstep pickups across Vesu, Adajan, Pal, and Surat Airport (STV).',
};

export default function ContactPage() {
  const openWhatsApp = (query: string) => {
    const url = 'https://wa.me/919173307039?text=' + encodeURIComponent(query);
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <article className="pt-28 pb-20 bg-[#F7F5EE] min-h-screen text-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-neutral-600">
          <a href="/" className="hover:text-amber-700 transition-colors">Home</a>
          <span>/</span>
          <span className="text-amber-800 font-bold">Contact Us</span>
        </nav>

        {/* Hero Header */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>●</span> 24/7 Human Dispatch Hotline Active
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-tight">
            Contact Swastik Cab (Swastik Cabs Surat)
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
            Need an urgent local cab, early morning airport transfer to Mumbai, or multi-day Gujarat pilgrimage taxi? Contact our Surat dispatch desk 24 hours a day, 7 days a week.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="tel:+919173307039"
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-xs sm:text-sm tracking-wide shadow-md transition-all inline-flex items-center gap-2"
            >
              <PhoneCallIcon className="w-4 h-4" />
              <span>Call +91 91733 07039</span>
            </a>
            <button
              onClick={() => openWhatsApp('Hi Swastik Cab, I want to book a cab right now.')}
              className="px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm tracking-wide transition-all inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>Instant WhatsApp Booking</span>
            </button>
          </div>
        </header>

        {/* Contact Info Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <MapPinIcon className="w-4 h-4 text-amber-600" />
              <span>Registered Headquarters</span>
            </div>
            <h3 className="text-base font-black text-neutral-950">Dindoli Main Office</h3>
            <address className="not-italic text-xs text-neutral-600 leading-relaxed">
              Swastik Cab (Swastik Cabs Surat)<br />
              Road No. 1, Kashi Nagar, Dindoli,<br />
              Surat, Gujarat 394210, India
            </address>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <ClockIcon className="w-4 h-4 text-amber-600" />
              <span>Hours of Operation</span>
            </div>
            <h3 className="text-base font-black text-neutral-950">24/7/365 Non-Stop</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Our dispatch managers operate throughout the night and early morning with zero interruption.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <MailIcon className="w-4 h-4 text-amber-600" />
              <span>Direct Inquiries</span>
            </div>
            <h3 className="text-base font-black text-neutral-950">Online Support</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Email: <a href="mailto:support@swastikcab.com" className="text-amber-800 hover:underline font-semibold">support@swastikcab.com</a><br />
              WhatsApp: <a href="https://wa.me/919173307039" className="text-amber-800 hover:underline font-semibold">+91 91733 07039</a>
            </p>
          </div>
        </section>

        {/* Primary Dispatch Points across Surat */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-xl font-black text-neutral-950 tracking-tight">
            Key Surat Local Chauffeur Bays (10–15 Mins Pickup)
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Our active fleet patrols every major neighborhood for immediate pickup:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-amber-900/10 text-xs">
              <div className="font-bold text-neutral-900">Vesu & VIP Road</div>
              <div className="text-neutral-600 text-[11px] mt-0.5">Average pickup: 8–10 mins</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-amber-900/10 text-xs">
              <div className="font-bold text-neutral-900">Adajan & Pal</div>
              <div className="text-neutral-600 text-[11px] mt-0.5">Average pickup: 10–12 mins</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-amber-900/10 text-xs">
              <div className="font-bold text-neutral-900">Varachha & Katargam</div>
              <div className="text-neutral-600 text-[11px] mt-0.5">Average pickup: 10–14 mins</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-amber-900/10 text-xs">
              <div className="font-bold text-neutral-900">Surat Airport (STV)</div>
              <div className="text-neutral-600 text-[11px] mt-0.5">Average pickup: 5–8 mins</div>
            </div>
          </div>
        </section>

        {/* Google Maps Location Info */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-xl font-black text-neutral-950 tracking-tight">
            Locate Us on Google Maps
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Visit our registered operations office or view verified directions on Google Maps:
          </p>
          <div className="pt-2">
            <a
              href="https://share.google/NZ37qkdeiIkD5dtkm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-900 font-bold text-xs hover:bg-amber-500/25 transition-all"
            >
              <MapPinIcon className="w-4 h-4 text-amber-700" />
              <span>Open Swastik Cab on Google Maps</span> ↗
            </a>
          </div>
        </section>

      </div>
    </article>
  );
}
