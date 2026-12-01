"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/config/site";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

gsap.registerPlugin(ScrollTrigger);

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-faq-header]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="scroll-mt-20 py-12 sm:py-16 bg-black text-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div data-faq-header className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] font-normal text-white/75 mb-3">
            06 · FAQ
          </span>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
            Frequently asked questions.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#A1A1AA]">
            Everything you need to know about timings, location, and memberships.
          </p>
        </div>

        {/* Screen Movie Dark Accordion Cards */}
        <div className="space-y-2.5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="bg-[#111111] border border-white/10 hover:border-white/20 rounded-xl px-4 sm:px-5 py-3.5 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                    {item.question}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#1C1C1E] border border-white/10 flex items-center justify-center shrink-0 text-[#FF7A00]">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-2.5 pr-8 text-xs sm:text-sm text-[#A1A1AA] font-normal leading-relaxed animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Inquiries Prompt */}
        <div className="mt-8 text-center">
          <p className="text-xs sm:text-sm text-[#A1A1AA] mb-3">
            Have another question? Message our desk directly on WhatsApp.
          </p>
          <WhatsAppButton
            type="general"
            variant="primary"
            size="sm"
            className="h-[40px] px-5 rounded-full text-xs font-semibold"
          >
            Message Front Desk
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
