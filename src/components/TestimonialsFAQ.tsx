import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { FAQS } from '../lib/data';
import { ChevronDownIcon } from './BrandIcons';

export const TestimonialsFAQ: React.FC = () => {
  return (
    <section id="faq" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mt-2">
            Clear Answers to Common Questions
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Learn more about our billing, airport waiting, vehicle cleanliness, and trip dispatch policies.
          </p>
        </div>

        <Accordion.Root type="single" collapsible className="space-y-2.5">
          {FAQS.map((faq, idx) => (
            <Accordion.Item
              key={faq.question}
              value={`item-${idx}`}
              className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-2xs"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger className="flex flex-1 items-center justify-between p-4 text-left text-sm font-bold text-neutral-950 hover:bg-slate-50 transition-colors group">
                  <span>{faq.question}</span>
                  <span className="text-slate-400 group-data-[state=open]:rotate-180 transition-transform duration-200 ml-3 shrink-0">
                    <ChevronDownIcon className="w-4 h-4" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

      </div>
    </section>
  );
};
