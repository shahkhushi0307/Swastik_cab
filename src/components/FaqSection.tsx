import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppConfig } from '../lib/AppConfigContext';
import { ChevronDownIcon, WhatsAppIcon, ArrowRightIcon } from './BrandIcons';

export const FaqSection: React.FC = () => {
  const { faqItems } = useAppConfig();
  // Keep initially collapsed (null) so all questions start closed on scroll
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full">
            AEO Voice & Assistant Answers
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-950 tracking-tight mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Direct, factual answers optimized for voice assistants and travelers seeking reliable outstation and local cabs in Surat.
          </p>
        </motion.div>

        {/* BLUF Voice-Optimized Accordion List */}
        <div className="space-y-3.5">
          {faqItems.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen 
                    ? 'border-amber-400 bg-[#F7F5EE]/50 shadow-sm' 
                    : 'border-slate-200 bg-white hover:border-slate-300 shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 text-left transition-colors group focus:outline-none"
                >
                  <span className="font-extrabold text-sm sm:text-base text-neutral-950 pr-4 group-hover:text-amber-600 transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen 
                        ? 'bg-amber-400 border-amber-500 text-neutral-950 rotate-180' 
                        : 'bg-slate-100 border-slate-200 text-slate-500 group-hover:bg-slate-200'
                    }`}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-slate-200/60 space-y-3">
                        {/* BLUF Highlight Answer */}
                        <div className="p-3.5 rounded-xl bg-amber-100/70 border border-amber-300/60 text-xs sm:text-sm text-neutral-950 font-bold leading-relaxed">
                          {faq.blufAnswer}
                        </div>

                        {/* Supporting context */}
                        {faq.supportingText && (
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                            {faq.supportingText}
                          </p>
                        )}

                        {/* Quick WhatsApp Action */}
                        <div className="pt-2 flex items-center justify-between gap-3 text-xs">
                          <span className="text-slate-500 hidden sm:inline">Need more details for your date?</span>
                          <motion.a
                            whileTap={{ scale: 0.98 }}
                            href={`https://wa.me/919173307039?text=${encodeURIComponent(faq.inquiryPayload)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 hover:bg-amber-400 text-white hover:text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-2xs"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 text-amber-400" />
                            <span>Ask on WhatsApp</span>
                            <ArrowRightIcon className="w-3 h-3" />
                          </motion.a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Help Desk Callout */}
        <div className="mt-10 p-5 rounded-2xl bg-[#F7F5EE] border border-amber-300/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-extrabold text-sm text-neutral-950">Have a custom outstation route or corporate inquiry?</h4>
            <p className="text-xs text-slate-600 mt-0.5">Our 24/7 Surat dispatch team replies in under 2 minutes.</p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="tel:+919173307039"
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-neutral-950 font-bold text-xs transition-colors"
            >
              Call +91 91733 07039
            </a>
            <a
              href="https://wa.me/919173307039?text=Hello%20Swastik%20Cab%2C%20I%20have%20a%20question%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-2xs"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
