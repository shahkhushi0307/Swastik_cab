import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../lib/data';

export const TestimonialsFAQ: React.FC = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight mt-2">
            Clear Answers to Common Questions
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Learn more about our billing, airport waiting, vehicle cleanliness, and trip dispatch policies.
          </p>
        </div>

        <Accordion.Root type="single" collapsible className="space-y-3">
          {FAQS.map((faq, idx) => (
            <Accordion.Item
              key={faq.question}
              value={`item-${idx}`}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger className="flex flex-1 items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-neutral-950 hover:bg-slate-50 transition-colors group">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500 transition-transform duration-200 group-data-[state=open]:rotate-180 shrink-0 ml-3" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

      </div>
    </section>
  );
};
