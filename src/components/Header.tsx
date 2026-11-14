import React, { useState, useEffect } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { ChevronDown, Menu, X, Phone, ShieldCheck, User } from 'lucide-react';
import { SWASTIK_INFO, OUTSTATION_ROUTES } from '../lib/data';
import { SwastikBrandLogo, WhatsAppIcon, PhoneCallIcon } from './BrandIcons';
import { useAuth } from '../lib/AuthContext';

interface HeaderProps {
  onNavClick: (page: string) => void;
  currentPage: string;
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavClick, currentPage, onOpenAuth }) => {
  const { user, isAuthenticated } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', target: 'home' },
    { name: 'Fleet', target: 'fleet' },
    { name: 'Routes', target: 'routes', hasDropdown: true },
    { name: 'Tariffs', target: 'tariffs' },
    { name: 'Safety', target: 'safety' },
    { name: 'Reviews', target: 'reviews' },
    { name: 'Location', target: 'location' },
    { name: 'FAQs', target: 'faq' },
    { name: 'Inquiry', target: 'inquiry' },
  ];

  const handleItemClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavClick(target);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm py-3'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/50 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo (Fully clickable) */}
          <button
            type="button"
            onClick={() => handleItemClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group"
            aria-label="Swastik Cabs Home"
          >
            <SwastikBrandLogo className="w-10 h-10 sm:w-11 sm:h-11 group-hover:scale-105 transition-transform" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-neutral-950 font-sans leading-none">
                  SWASTIK <span className="text-amber-500">CAB</span>
                </span>
                <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  SURAT
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide block mt-0.5">
                Chauffeur Taxi Service
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <Popover key={item.name} className="relative">
                    {({ open }) => (
                      <>
                        <Popover.Button
                          className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1 focus:outline-none ${
                            open ? 'text-neutral-950 bg-slate-100' : 'text-slate-700 hover:text-neutral-950 hover:bg-slate-50'
                          }`}
                        >
                          {item.name}
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180 text-amber-600' : 'text-slate-400'}`} />
                        </Popover.Button>

                        <Transition
                          enter="transition duration-150 ease-out"
                          enterFrom="opacity-0 translate-y-1"
                          enterTo="opacity-100 translate-y-0"
                          leave="transition duration-100 ease-in"
                          leaveFrom="opacity-100 translate-y-0"
                          leaveTo="opacity-0 translate-y-1"
                        >
                          <Popover.Panel className="absolute left-1/2 z-50 mt-2 w-80 -translate-x-1/2 rounded-2xl bg-white p-3 shadow-xl border border-slate-200">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 border-b border-slate-100">
                              Direct Highway Corridors
                            </div>
                            <div className="space-y-1 mt-1">
                              {OUTSTATION_ROUTES.slice(0, 4).map((r) => (
                                <button
                                  key={r.id}
                                  type="button"
                                  onClick={() => handleItemClick('routes')}
                                  className="w-full text-left p-2.5 rounded-xl hover:bg-amber-50 flex items-center justify-between text-xs transition-colors"
                                >
                                  <div>
                                    <span className="font-bold text-neutral-900 block">{r.from} ➔ {r.to.split(' ')[0]}</span>
                                    <span className="text-[10px] text-slate-500">{r.distance} • {r.duration}</span>
                                  </div>
                                  <span className="font-mono font-bold text-neutral-900">{r.oneWayRate}</span>
                                </button>
                              ))}
                            </div>
                          </Popover.Panel>
                        </Transition>
                      </>
                    )}
                  </Popover>
                );
              }

              const isActive = currentPage === item.target;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleItemClick(item.target)}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    isActive ? 'text-neutral-950 bg-amber-100 font-bold' : 'text-slate-700 hover:text-neutral-950 hover:bg-slate-100'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Right Direct Inquiry & Auth CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${SWASTIK_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-neutral-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
              title="Call Surat Dispatch"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-900" />
              <span>{SWASTIK_INFO.phone}</span>
            </a>

            <a
              href={SWASTIK_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 border border-amber-500 shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
              <span>Inquiry</span>
            </a>

            {/* Profile / Login Button */}
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => handleItemClick('profile')}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-neutral-950 bg-white border border-slate-300 hover:border-amber-400 shadow-2xs transition-all"
                title="View Profile & Settings"
              >
                <div className="w-5 h-5 rounded-full bg-amber-400 text-neutral-950 text-[10px] font-black flex items-center justify-center">
                  {user?.name?.[0] || 'U'}
                </div>
                <span className="hidden md:inline">{user?.name?.split(' ')[0]}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-neutral-950 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={`tel:${SWASTIK_INFO.phoneRaw}`}
              className="p-2.5 rounded-xl bg-slate-100 text-neutral-900 border border-slate-300"
              aria-label="Call Swastik Cabs"
            >
              <PhoneCallIcon className="w-4 h-4 text-neutral-900" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 text-neutral-900 border border-slate-300"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-5 py-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Navigation Menu</span>
            <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Surat Hub
            </span>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => handleItemClick(item.target)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-neutral-900 hover:bg-amber-50 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="pt-4 mt-3 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => handleItemClick('profile')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-slate-300"
              >
                <User className="w-4 h-4 text-amber-600" />
                <span>My Profile & Settings</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-slate-300"
              >
                <User className="w-4 h-4 text-slate-700" />
                <span>Sign In / Register</span>
              </button>
            )}
            <a
              href={`tel:${SWASTIK_INFO.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call +91 91733 07039</span>
            </a>
            <a
              href={SWASTIK_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-800" />
              <span>Inquire via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
