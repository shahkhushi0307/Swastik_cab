import React from 'react';
import { Star, CheckCircle, ExternalLink } from 'lucide-react';
import { GOOGLE_REVIEWS, SWASTIK_INFO } from '../lib/data';
import { Card3D } from './Card3D';

export const GoogleReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Google Brand Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-300 text-xs font-bold text-slate-800">
              {/* Google colored G */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Verified Google Customer Reviews</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-3">
              What Surat Riders Say About Swastik Cab
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-xl">
              Authentic feedback from families and business travelers in Deladva, Dindoli, and across Surat who rely on our cabs.
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-4 rounded-2xl shadow-2xs">
            <div className="text-center">
              <span className="font-mono text-3xl font-black text-neutral-950 block leading-none">4.9</span>
              <div className="flex items-center gap-0.5 mt-1 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[10px] text-slate-500 font-semibold block mt-1">Google Rating</span>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <a
              href={SWASTIK_INFO.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-2xs"
            >
              <span>View on Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GOOGLE_REVIEWS.map((rev) => (
            <Card3D key={rev.id} depth={8} glowColor="rgba(250, 204, 21, 0.15)">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 hover:border-amber-400 hover:bg-white shadow-2xs hover:shadow-md transition-all flex flex-col justify-between h-full">
                <div>
                  {/* Review Top Bar */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-amber-400 text-neutral-950 font-black text-xs flex items-center justify-center">
                        {rev.author[0]}
                      </div>
                      <div>
                        <h3 className="text-xs font-black text-neutral-950 leading-tight">{rev.author}</h3>
                        <p className="text-[10px] text-slate-500">{rev.location}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400">{rev.date}</span>
                  </div>

                  {/* 5 Stars */}
                  <div className="flex items-center gap-0.5 mb-2.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Review Content */}
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>

                {/* Route Pill */}
                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{rev.routeTaken}</span>
                </div>
              </div>
            </Card3D>
          ))}
        </div>

      </div>
    </section>
  );
};
