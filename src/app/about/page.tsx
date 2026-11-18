import { ShieldCheckIcon, MapPinIcon, ClockIcon } from '@/components/BrandIcons';

export const metadata = {
  title: 'About Swastik Cab (Swastik Cabs Surat) — Trusted Taxi Service Since 2015',
  description:
    'Learn about Swastik Cab (Swastik Cabs Surat) — Surat’s #1 24/7 commercial chauffeur service operating from Road No. 1, Kashi Nagar, Dindoli with dispatch across Vesu, Adajan, and Ring Road. 25,000+ completed rides, 0% surge, and verified GJ-05 fleet.',
};

export default function AboutPage() {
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
          <span className="text-amber-800 font-bold">About Swastik Cab</span>
        </nav>

        {/* Hero Header */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>●</span> Surat Premier Commercial Chauffeur Network
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-tight">
            About Swastik Cab (Swastik Cabs Surat)
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
            Founded with a singular commitment to absolute punctuality, zero surge pricing, and rider safety, Swastik Cab has served as Surat’s trusted regional mobility partner since 2015. Headquartered at <strong>Road No. 1, Kashi Nagar, Dindoli, Surat (394210)</strong>, our verified commercial yellow-plate fleet connects thousands of corporate executives, NRI families, and pilgrims annually to Mumbai, Ahmedabad, and beyond.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-neutral-100">
            <div className="p-3 bg-[#F7F5EE] rounded-xl text-center">
              <div className="text-xl sm:text-2xl font-black text-amber-800">25,000+</div>
              <div className="text-[11px] text-neutral-600 font-bold uppercase mt-0.5">Trips Completed</div>
            </div>
            <div className="p-3 bg-[#F7F5EE] rounded-xl text-center">
              <div className="text-xl sm:text-2xl font-black text-amber-800">4.9 ★</div>
              <div className="text-[11px] text-neutral-600 font-bold uppercase mt-0.5">Customer Rating</div>
            </div>
            <div className="p-3 bg-[#F7F5EE] rounded-xl text-center">
              <div className="text-xl sm:text-2xl font-black text-amber-800">100%</div>
              <div className="text-[11px] text-neutral-600 font-bold uppercase mt-0.5">Commercial Fleet</div>
            </div>
            <div className="p-3 bg-[#F7F5EE] rounded-xl text-center">
              <div className="text-xl sm:text-2xl font-black text-amber-800">0%</div>
              <div className="text-[11px] text-neutral-600 font-bold uppercase mt-0.5">Surge Always</div>
            </div>
          </div>
        </header>

        {/* Operational Philosophy */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <ShieldCheckIcon className="w-4 h-4 text-amber-600" />
              <span>Safety & Verification</span>
            </div>
            <h3 className="text-lg font-black text-neutral-950">Police-Verified Drivers</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Every chauffeur in our roster carries verified commercial badge credentials, spotless driving records, and intensive highway safety training.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <ClockIcon className="w-4 h-4 text-amber-600" />
              <span>Transparent Pricing</span>
            </div>
            <h3 className="text-lg font-black text-neutral-950">Zero Surge Pricing</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Rain, festivals, or midnight departures never trigger inflated algorithms. What we quote on WhatsApp or call is the exact price you pay.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <MapPinIcon className="w-4 h-4 text-amber-600" />
              <span>City-Wide Dispatch</span>
            </div>
            <h3 className="text-lg font-black text-neutral-950">Rapid 10–15 Min Pickup</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Strategically stationed chauffeur bays across Vesu, Adajan, Ring Road, Pal, and Surat Airport guarantee rapid doorstep arrival.
            </p>
          </div>
        </section>

        {/* Verified Head Office & Dispatch Hubs */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-xl font-black text-neutral-950 tracking-tight">
            Official Surat Headquarters & Verified NAP
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Swastik Cab operates under strict regional transport oversight with physical operating centers in Surat:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#F7F5EE] border border-amber-900/10 space-y-1.5">
              <span className="text-amber-800 font-bold text-xs uppercase tracking-wider">Head Office & Dispatch Center</span>
              <address className="not-italic text-xs font-semibold text-neutral-900 leading-relaxed">
                Swastik Cab (Swastik Cabs Surat)<br />
                Road No. 1, Kashi Nagar, Dindoli,<br />
                Surat, Gujarat 394210, India
              </address>
              <div className="text-xs text-neutral-600 pt-1">
                <strong>Phone:</strong> <a href="tel:+919173307039" className="text-amber-800 hover:underline">+91 91733 07039</a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F5EE] border border-amber-900/10 space-y-1.5">
              <span className="text-amber-800 font-bold text-xs uppercase tracking-wider">Regional Airport & Commercial Bays</span>
              <ul className="text-xs text-neutral-700 space-y-1">
                <li>• <strong>Vesu & VIP Road:</strong> Someshwara Enclave / University Road</li>
                <li>• <strong>Adajan & Pal:</strong> Star Bazar / Pal RTO Circle</li>
                <li>• <strong>Transit Gate:</strong> Surat Airport (STV) Chauffeur Terminal</li>
                <li>• <strong>Textile Hub:</strong> Ring Road Millennium Market</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Authority & Citations */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-xl font-black text-neutral-950 tracking-tight">
            Verified Citations & Web Presence
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Our brand entity is indexed and verified across leading national business directories:
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a 
              href="https://www.indiamart.com/swastik-cab/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <span>Verified on IndiaMART</span> ↗
            </a>
            <a 
              href="https://www.youtube.com/@rishabhtiwari9962" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <span>Official YouTube Channel</span> ↗
            </a>
            <a 
              href="https://swastik-cab.vercel.app/" 
              className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-900 text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <span>Official Website: swastik-cab.vercel.app</span>
            </a>
          </div>
        </section>

        {/* Call to Action */}
        <div className="rounded-3xl bg-neutral-950 p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-black">Plan Your Next Journey with Swastik Cab</h3>
            <p className="text-xs text-neutral-400 mt-1">Direct dispatcher line active 24/7. Instant WhatsApp response in 60 seconds.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => openWhatsApp('Hi Swastik Cab, I want to inquire about outstation cab booking.')}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-xs transition-all"
            >
              WhatsApp Dispatch
            </button>
            <a
              href="tel:+919173307039"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all"
            >
              Call +91 91733 07039
            </a>
          </div>
        </div>

      </div>
    </article>
  );
}
