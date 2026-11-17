import React from 'react';
import { ProgrammaticComparePage } from '../data/programmaticSeoPages';

interface CompareDetailViewProps {
  page: ProgrammaticComparePage;
  onGoHome: () => void;
}

export const CompareDetailView: React.FC<CompareDetailViewProps> = ({ page, onGoHome }) => {
  const openWhatsApp = (query: string) => {
    const url = 'https://wa.me/919173307039?text=' + encodeURIComponent(query);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="pt-28 pb-20 bg-[#F7F5EE] min-h-screen text-neutral-900">
      {/* Breadcrumb & Navigation */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-xs font-semibold text-neutral-600">
          <button onClick={onGoHome} className="hover:text-amber-700 transition-colors">
            Home
          </button>
          <span>/</span>
          <span className="text-neutral-500">Compare</span>
          <span>/</span>
          <span className="text-amber-800 font-bold truncate">{page.heading}</span>
        </nav>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Hero Banner */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>●</span> Transparent Fleet Service Comparison
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-tight">
            {page.heading}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
            {page.subheading}
          </p>
          <div className="bg-neutral-50 p-4 sm:p-5 rounded-2xl border border-neutral-200/60 text-xs sm:text-sm text-neutral-700 leading-relaxed">
            {page.summary}
          </div>
        </header>

        {/* Structured Comparison Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              Head-to-Head Feature Analysis
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-950">
              Detailed Comparison Breakdown
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 text-xs font-black uppercase tracking-wider text-neutral-500">
                  <th className="py-3.5 px-4">Evaluation Metric</th>
                  <th className="py-3.5 px-4 text-amber-800 bg-amber-50/50 rounded-t-xl">Swastik Cab</th>
                  <th className="py-3.5 px-4">{page.competitorName}</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm">
                {page.comparisonPoints.map((pt, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/60 transition-colors">
                    <td className="py-4 px-4 font-bold text-neutral-900 align-top">
                      {pt.feature}
                    </td>
                    <td className="py-4 px-4 font-semibold text-neutral-900 bg-amber-50/30 align-top">
                      <span className="text-emerald-700 font-bold mr-1.5">✓</span>
                      {pt.swastikCab}
                    </td>
                    <td className="py-4 px-4 text-neutral-600 align-top">
                      <span className="text-rose-600 font-bold mr-1.5">✕</span>
                      {pt.competitor}
                    </td>
                    <td className="py-4 px-4 text-neutral-500 font-medium hidden sm:table-cell align-top">
                      {pt.advantage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Verdict Box */}
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-1.5">
            <h3 className="text-sm font-black text-amber-950 uppercase tracking-wider">
              Expert Editorial Verdict
            </h3>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-normal">
              {page.verdict}
            </p>
          </div>
        </section>

        {/* 4 Unique BLUF FAQs */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              Bottom Line Up Front (BLUF)
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {page.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-neutral-50 border border-neutral-200/60 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WhatsApp & Call Action Card */}
        <section className="rounded-3xl bg-neutral-950 p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-amber-400/20">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <span>●</span> Guaranteed Chauffeur Dispatch Active
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Experience the Swastik Cab Difference
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              0% surge pricing, dedicated sanitized cars, and verified chauffeurs dispatched across Surat.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openWhatsApp(`Hi Swastik Cab, I would like to book a cab after reading your comparison guide (${page.heading}).`)}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-sm tracking-wide shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              Book on WhatsApp
            </button>
            <a
              href="tel:+919173307039"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wide border border-white/20 transition-all"
            >
              Call +91 91733 07039
            </a>
          </div>
        </section>

      </div>
    </article>
  );
};
