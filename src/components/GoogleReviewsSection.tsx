import React from 'react';
import { motion } from 'framer-motion';
import { GOOGLE_REVIEWS, SWASTIK_INFO } from '../lib/data';
import { StarIcon, CheckIcon, ExternalLinkIcon, GoogleLogoSvg } from './BrandIcons';

export const GoogleReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 md:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-slate-100 border border-slate-300 text-xs font-bold text-slate-800">
              <GoogleLogoSvg className="w-4 h-4" />
              <span>Verified Google Customer Reviews</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
              What Surat Riders Say About Swastik Cab
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-xl">
              Authentic feedback from families and business travelers in Deladva, Dindoli, and across Surat who rely on our cabs.
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-3.5 rounded-xl shadow-2xs">
            <div className="text-center">
              <span className="font-mono text-2xl font-black text-neutral-950 block leading-none">5.0</span>
              <div className="flex items-center gap-0.5 mt-1 justify-center">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-3.5 h-3.5 text-amber-500" />
                ))}
              </div>
              <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">16 Google Reviews</span>
            </div>
            <div className="h-9 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <a
                href={SWASTIK_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>Write Review</span>
                <StarIcon className="w-3 h-3 text-neutral-950" />
              </a>
              <a
                href={SWASTIK_INFO.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>View on Maps</span>
                <ExternalLinkIcon className="w-3 h-3 text-amber-400" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* 4 Clean Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {GOOGLE_REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-amber-400 hover:bg-white shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Review Top Bar */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xs font-bold text-neutral-950 leading-tight">{rev.author}</h3>
                    <p className="text-[10px] text-slate-500">{rev.location}</p>
                  </div>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>

                {/* 5 Stars */}
                <div className="flex items-center gap-0.5 mb-2.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-3.5 h-3.5 text-amber-500" />
                  ))}
                </div>

                {/* Review Content */}
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Route Pill */}
              <div className="mt-4 pt-2.5 border-t border-slate-200 flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">{rev.routeTaken}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
