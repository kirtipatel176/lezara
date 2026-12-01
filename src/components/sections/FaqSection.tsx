"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/config/site";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-white text-[#1D1D1F] border-b border-[#E5E7EB]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
            Common Questions
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F]">
            Frequently Asked Questions.
          </h2>
          <p className="mt-4 text-base text-[#1D1D1F]/70 font-normal leading-relaxed">
            Everything you need to know about our club culture, beginner onboarding, and memberships.
          </p>
        </div>

        {/* Clean Apple Accordion */}
        <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="py-6 transition-colors">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-start justify-between gap-6 text-left cursor-pointer focus-visible:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg sm:text-xl font-semibold text-[#1D1D1F] leading-snug">
                    {item.question}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#F5F5F7] flex items-center justify-center shrink-0 mt-0.5 text-[#0071E3] transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-3 pr-10 text-sm text-[#1D1D1F]/75 font-normal leading-relaxed animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Inquiries Prompt */}
        <div className="mt-12 text-center pt-2">
          <p className="text-sm text-[#1D1D1F]/70 font-normal mb-4">
            Have another question? Our club team is on standby to assist you on WhatsApp.
          </p>
          <WhatsAppButton
            type="general"
            variant="primary"
            size="sm"
          >
            Message the Front Desk
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
