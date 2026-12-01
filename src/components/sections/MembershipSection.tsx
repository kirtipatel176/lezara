"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Table } from "lucide-react";
import { membershipTiers, comparisonMatrix } from "@/data/memberships";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const shortPerks: Record<string, string[]> = {
  "1-month": [
    "Full strength, cardio & turf access",
    "Floor coach guidance included",
    "Digital lockers, showers & UV water",
    "₹0 joining fee",
  ],
  "3-months": [
    "Full strength, cardio & turf access",
    "Detailed movement screening",
    "Steam bath (1x / week)",
    "1 complimentary guest pass",
  ],
  "6-months": [
    "Full strength, cardio & turf access",
    "Custom starter routine",
    "Unlimited steam bath access",
    "14-day freeze · 3 guest passes",
  ],
  "12-months": [
    "Best monthly rate (save ₹12,000/yr)",
    "Quarterly 1-on-1 coach review",
    "Unlimited steam + welcome kit",
    "30-day freeze · 6 guest passes",
  ],
};

export function MembershipSection() {
  const [showTable, setShowTable] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-membership-header]", {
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

      gsap.from("[data-membership-card]", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-membership-grid]",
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
      id="membership"
      className="scroll-mt-20 py-12 sm:py-16 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div data-membership-header className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] font-normal text-white/75 mb-3">
            02 · Membership
          </span>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
            Simple, transparent pricing.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#A1A1AA]">
            Zero joining fees, no automatic card renewals, and full floor access on every plan.
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowTable(!showTable)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C1C1E] border border-white/10 hover:border-white/30 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <Table className="w-3.5 h-3.5 text-[#2F80FF]" />
              <span>{showTable ? "Hide Plan Comparison" : "Compare All Plans"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Stacked Readable Cards / Desktop 4-Column Straight Grid */}
        <div data-membership-grid className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
          {membershipTiers.map((tier) => {
            const isPopular = Boolean(tier.popular);
            const perks = shortPerks[tier.id] ?? tier.inclusions.slice(0, 4);

            return (
              <div
                key={tier.id}
                data-membership-card
                className={cn(
                  "rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-colors duration-200 bg-[#111111]",
                  isPopular
                    ? "border border-[#FF7A00]/70"
                    : "border border-white/10 hover:border-white/25"
                )}
              >
                <div>
                  {/* Mobile: Duration + Price side-by-side for instant comparison; Desktop: Stacked */}
                  <div className="flex items-start justify-between gap-3 sm:block pb-3.5 border-b border-white/10">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm sm:text-base font-semibold tracking-[-0.01em] text-white">
                          {tier.durationLabel}
                        </h3>
                        {isPopular && (
                          <span className="text-[10px] font-medium bg-[#FF7A00] text-black px-2 py-0.5 rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                      <span className="block sm:hidden text-xs text-[#A1A1AA] mt-0.5">
                        {tier.monthlyEquivalent}
                      </span>
                    </div>

                    <div className="text-right sm:text-left sm:mt-3">
                      <span className="text-xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                        {tier.price}
                      </span>
                      <span className="hidden sm:block text-xs text-[#A1A1AA] mt-1">
                        {tier.monthlyEquivalent}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-1.5 sm:gap-2">
                    {perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-xs leading-snug sm:leading-relaxed text-white/80"
                      >
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 mt-0.5 text-[#2F80FF]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3.5 sm:mt-6">
                  <WhatsAppButton
                    type="membership"
                    customMessage={`Hello Le Zara Fitness, I am interested in the ${tier.name} (${tier.price}) membership plan.`}
                    variant={isPopular ? "primary" : "secondary"}
                    size="sm"
                    className="w-full justify-center h-[40px]"
                  >
                    Join {tier.durationLabel}
                  </WhatsAppButton>
                </div>
              </div>
            );
          })}
        </div>

        {/* Collapsible Comparison Matrix */}
        {showTable && (
          <div className="mt-6">
            {/* Mobile Single Unified Compact Comparison Card */}
            <div className="md:hidden bg-[#111111] border border-white/10 rounded-xl overflow-hidden">
              {/* Single Top Header Row */}
              <div className="grid grid-cols-4 gap-1 px-3.5 py-2.5 bg-[#1C1C1E] border-b border-white/10 text-center">
                <span className="text-[11px] font-medium text-[#A1A1AA]">1M</span>
                <span className="text-[11px] font-medium text-[#A1A1AA]">3M</span>
                <span className="text-[11px] font-semibold text-[#FF7A00]">6M ★</span>
                <span className="text-[11px] font-medium text-[#A1A1AA]">12M</span>
              </div>

              {/* Compact Divided Feature Rows */}
              <div className="divide-y divide-white/10">
                {comparisonMatrix.map((row) => (
                  <div key={row.feature} className="px-3.5 py-2.5 space-y-1.5">
                    <p className="text-[11px] font-medium text-white/90">
                      {row.feature}
                    </p>
                    <div className="grid grid-cols-4 gap-1 text-center items-center">
                      {(["monthly", "quarterly", "halfYearly", "annual"] as const).map(
                        (key) => (
                          <div
                            key={key}
                            className={cn(
                              "text-[11px] leading-tight flex items-center justify-center min-h-[16px]",
                              key === "halfYearly" ? "text-white font-medium" : "text-[#A1A1AA]"
                            )}
                          >
                            {typeof row[key] === "boolean" ? (
                              row[key] ? (
                                <Check className="w-3.5 h-3.5 text-[#2F80FF]" />
                              ) : (
                                <span className="text-white/25">—</span>
                              )
                            ) : (
                              <span>{row[key]}</span>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Comparison Table */}
            <div className="hidden md:block bg-[#111111] rounded-lg border border-white/10 overflow-hidden p-5 sm:p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[#A1A1AA]">
                      <th className="py-3 px-3 font-medium">Feature</th>
                      <th className="py-3 px-3 font-medium text-center">1 Month</th>
                      <th className="py-3 px-3 font-medium text-center">3 Months</th>
                      <th className="py-3 px-3 font-medium text-center text-[#FF7A00]">6 Months</th>
                      <th className="py-3 px-3 font-medium text-center">12 Months</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {comparisonMatrix.map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3 px-3 font-medium text-white">{row.feature}</td>
                        {(["monthly", "quarterly", "halfYearly", "annual"] as const).map((col) => (
                          <td key={col} className="py-3 px-3 text-center">
                            {typeof row[col] === "boolean" ? (
                              row[col] ? (
                                <Check className="w-4 h-4 text-[#2F80FF] mx-auto" />
                              ) : (
                                <span className="text-white/30">—</span>
                              )
                            ) : (
                              <span className="text-white/90">{row[col]}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
