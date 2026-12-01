"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { gymRequirementsAndRules } from "@/data/rules";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function RulesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openMobileId, setOpenMobileId] = useState<string>(gymRequirementsAndRules[0]?.id ?? "");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-rules-header]", {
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

      gsap.from("[data-rule-col]", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-rules-grid]",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="rules"
      className="scroll-mt-20 py-12 sm:py-16 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div data-rules-header className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] font-normal text-white/75 mb-3">
            05 · Floor Standards
          </span>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
            Simple rules for a focused space.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#A1A1AA]">
            Clear guidelines to keep the training floor safe, clean, and welcoming.
          </p>
        </div>

        {/* Mobile Compact Accordion */}
        <div className="mt-6 sm:hidden space-y-2.5">
          {gymRequirementsAndRules.map((category) => {
            const isOpen = openMobileId === category.id;
            return (
              <div
                key={category.id}
                className="bg-[#111111] border border-white/10 rounded-xl px-4 py-3"
              >
                <button
                  type="button"
                  onClick={() => setOpenMobileId(isOpen ? "" : category.id)}
                  className="w-full flex items-center justify-between text-left py-1 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-white">
                    {category.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-[#FF7A00] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <ul className="mt-2.5 pt-2.5 border-t border-white/10 space-y-2">
                    {category.items.map((item) => (
                      <li
                        key={item.label}
                        className="pb-2 border-b border-white/10 last:border-b-0 last:pb-0"
                      >
                        <span className="text-xs font-medium text-white block">
                          {item.label}
                        </span>
                        <span className="text-[11px] font-normal text-[#A1A1AA] block mt-0.5 leading-snug">
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop 4-Column Cards */}
        <div data-rules-grid className="mt-7 hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gymRequirementsAndRules.map((category) => (
            <div
              key={category.id}
              data-rule-col
              className="bg-[#111111] border border-white/10 rounded-xl p-4 space-y-3"
            >
              <h3 className="text-sm font-semibold text-white pb-2.5 border-b border-white/10">
                {category.title}
              </h3>

              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.label}
                    className="pb-2 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <span className="text-xs font-medium text-white block">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-normal text-[#A1A1AA] block mt-0.5 leading-snug">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
