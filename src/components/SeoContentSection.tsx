import React, { useState, useEffect } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SeoTemplateDefinition } from '../types/invoice';

interface SeoContentSectionProps {
  template: SeoTemplateDefinition;
}

export const SeoContentSection: React.FC<SeoContentSectionProps> = ({ template }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIndex(0);
  }, [template.slug]);

  const nicheLabel =
    template.slug === '' ? 'professional' : template.nicheName;

  return (
    <section
      aria-label="Invoice creation guide and frequently asked questions"
      className="no-print max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14"
    >
      {/* 1. How to Create in 3 Simple Steps */}
      <div id="how-it-works" className="space-y-6 scroll-mt-20">
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
            How to create a {nicheLabel} invoice in 3 simple steps
          </h2>
          <p className="text-sm text-[#5A6572] dark:text-[#9CA6B2]">
            Complete your billing details once and export a clean A4 PDF directly from your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {template.steps.map((step, index) => (
            <div
              key={step.title}
              className="bg-white dark:bg-[#232931] border border-[#E5E3DD] dark:border-[#303742] rounded-xl p-5 space-y-2.5"
            >
              <div className="text-xs font-mono-tabular font-semibold text-[#2F7A78] dark:text-[#4FA3A0]">
                0{index + 1}.
              </div>
              <h3 className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
                {step.title}
              </h3>
              <p className="text-sm text-[#5A6572] dark:text-[#9CA6B2] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. What to Include Checklist */}
      <div
        id="checklist"
        className="bg-white dark:bg-[#232931] border border-[#E5E3DD] dark:border-[#303742] rounded-xl p-6 sm:p-8 space-y-5 scroll-mt-20"
      >
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
            What to include on a {nicheLabel} invoice
          </h2>
          <p className="text-sm text-[#5A6572] dark:text-[#9CA6B2]">
            Verify these essential fields before sending your PDF so clients approve and pay on time.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
          {template.checklist.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#1E242B] dark:text-[#E6E8EB] leading-relaxed"
            >
              <Check
                className="w-4 h-4 mt-0.5 text-[#2F7A78] dark:text-[#4FA3A0] shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 3. Niche-Specific FAQs Accordion */}
      <div id="faq" className="space-y-5 scroll-mt-20">
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
            Frequently asked questions
          </h2>
          <p className="text-sm text-[#5A6572] dark:text-[#9CA6B2]">
            Answers tailored for {nicheLabel} billing and PDF exports.
          </p>
        </div>

        <div className="bg-white dark:bg-[#232931] border border-[#E5E3DD] dark:border-[#303742] rounded-xl divide-y divide-[#E5E3DD] dark:divide-[#303742]">
          {template.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full min-h-[52px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24]/50 transition-colors"
                >
                  <span className="text-sm sm:text-[15px] font-medium text-[#1E242B] dark:text-[#E6E8EB]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5A6572] dark:text-[#9CA6B2] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#5A6572] dark:text-[#9CA6B2] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
