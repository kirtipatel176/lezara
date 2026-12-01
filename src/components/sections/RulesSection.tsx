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
      className="scroll-mt-16 py-12 sm:py-16 bg-[#09080A] text-[#ECEBEE] border-b border-[#1F1B24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div data-rules-header className="pb-5 border-b border-[#1F1B24]">
          <span className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#8E8D93] block mb-1">
            05 · Floor Standards
          </span>
          <h2 className="text-2xl sm:text-4xl font-light tracking-[0.03em] leading-tight text-[#ECEBEE]">
            Requirements &amp; Club Rules
          </h2>
        </div>

        {/* Mobile Compact Accordion */}
        <div className="mt-5 sm:hidden divide-y divide-[#1F1B24] border-y border-[#1F1B24]">
          {gymRequirementsAndRules.map((category) => {
            const isOpen = openMobileId === category.id;
            return (
              <div key={category.id} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenMobileId(isOpen ? "" : category.id)}
                  className="w-full flex items-center justify-between text-left py-1 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-normal tracking-[0.02em] text-[#ECEBEE]">
                    {category.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-[#8B5CF6] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <ul className="mt-2.5 space-y-2 pl-0.5">
                    {category.items.map((item) => (
                      <li
                        key={item.label}
                        className="pb-2 border-b border-[#1F1B24]/60 last:border-b-0 last:pb-0"
                      >
                        <span className="text-xs font-normal text-[#ECEBEE] block">
                          {item.label}
                        </span>
                        <span className="text-[11px] font-light text-[#8E8D93] block mt-0.5 leading-snug">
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

        {/* Tablet & Desktop 4-Column Grid */}
        <div data-rules-grid className="mt-6 hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gymRequirementsAndRules.map((category) => (
            <div key={category.id} data-rule-col className="border-t border-[#374151] pt-3.5 space-y-3">
              <h3 className="text-sm font-normal tracking-[0.04em] text-[#ECEBEE]">
                {category.title}
              </h3>

              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.label}
                    className="pb-2 border-b border-[#1F1B24] last:border-b-0 last:pb-0"
                  >
                    <span className="text-xs font-normal text-[#ECEBEE] block">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-light text-[#8E8D93] block mt-0.5 leading-snug">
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
