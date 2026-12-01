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
  const [showTable, setShowTable] = useState(false);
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
      className="scroll-mt-16 py-12 sm:py-16 bg-[#09080A] text-[#ECEBEE] border-b border-[#1F1B24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div data-membership-header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#1F1B24]">
          <div>
            <span className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#8E8D93] block mb-1">
              02 · Club Access
            </span>
            <h2 className="text-2xl sm:text-4xl font-light tracking-[0.03em] leading-tight text-[#ECEBEE]">
              Membership Plans
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowTable(!showTable)}
            className="inline-flex items-center gap-2 text-[13px] font-normal text-[#8E8D93] hover:text-[#ECEBEE] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Table className="w-4 h-4 text-[#8B5CF6]" />
            <span>{showTable ? "Hide Comparison" : "Compare Plans"}</span>
          </button>
        </div>

        {/* Mobile Stacked Readable Cards / Desktop 4-Column Straight Grid */}
        <div data-membership-grid className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
          {membershipTiers.map((tier) => {
            const isPopular = Boolean(tier.popular);
            const perks = shortPerks[tier.id] ?? tier.inclusions.slice(0, 4);

            return (
              <div
                key={tier.id}
                data-membership-card
                className={cn(
                  "rounded-lg p-4 sm:p-5 flex flex-col justify-between transition-colors duration-200 bg-[#121014]",
                  isPopular
                    ? "border border-[#8B5CF6]"
                    : "border border-[#1F1B24] hover:border-[#374151]"
                )}
              >
                <div>
                  {/* Mobile: Duration + Price side-by-side for instant comparison; Desktop: Stacked */}
                  <div className="flex items-start justify-between gap-3 sm:block pb-3.5 border-b border-[#1F1B24]">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm sm:text-base font-normal tracking-[0.02em] text-[#ECEBEE]">
                          {tier.durationLabel}
                        </h3>
                        {isPopular && (
                          <span className="text-[10px] font-normal uppercase tracking-[0.08em] bg-[#8B5CF6] text-[#09080A] px-2 py-0.5 rounded-none">
                            Popular
                          </span>
                        )}
                      </div>
                      <span className="block sm:hidden text-xs font-light text-[#8E8D93] mt-0.5">
                        {tier.monthlyEquivalent}
                      </span>
                    </div>

                    <div className="text-right sm:text-left sm:mt-3">
                      <span className="text-xl sm:text-3xl font-light tracking-[0.02em] text-[#ECEBEE]">
                        {tier.price}
                      </span>
                      <span className="hidden sm:block text-xs font-light text-[#8E8D93] mt-1">
                        {tier.monthlyEquivalent}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-1.5 sm:gap-2">
                    {perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-light leading-snug sm:leading-relaxed text-[#ECEBEE]/85"
                      >
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 mt-0.5 text-[#8B5CF6]" />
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
                    className="w-full justify-center h-[40px] sm:h-[44px]"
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
            {/* Mobile Feature-by-Feature Comparison Cards (No horizontal scroll) */}
            <div className="md:hidden space-y-2.5">
              {comparisonMatrix.map((row) => (
                <div
                  key={row.feature}
                  className="bg-[#121014] border border-[#1F1B24] rounded-lg p-3.5"
                >
                  <p className="text-xs font-normal text-[#ECEBEE] pb-2.5 border-b border-[#1F1B24]">
                    {row.feature}
                  </p>
                  <div className="grid grid-cols-4 gap-2 pt-2.5 text-center">
                    {(
                      [
                        { key: "monthly", label: "1M", popular: false },
                        { key: "quarterly", label: "3M", popular: false },
                        { key: "halfYearly", label: "6M", popular: true },
                        { key: "annual", label: "12M", popular: false },
                      ] as const
                    ).map(({ key, label, popular }) => (
                      <div key={key} className="space-y-1">
                        <span
                          className={cn(
                            "text-[10px] uppercase tracking-[0.08em] block",
                            popular ? "text-[#8B5CF6]" : "text-[#8E8D93]"
                          )}
                        >
                          {label}
                        </span>
                        <div className="text-[11px] font-light text-[#ECEBEE] flex items-center justify-center min-h-[18px]">
                          {typeof row[key] === "boolean" ? (
                            row[key] ? (
                              <Check className="w-3.5 h-3.5 text-[#8B5CF6]" />
                            ) : (
                              <span className="text-[#6B696E]">—</span>
                            )
                          ) : (
                            <span>{row[key]}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Comparison Table */}
            <div className="hidden md:block bg-[#121014] rounded-lg border border-[#374151] overflow-hidden p-5 sm:p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1F1B24] text-[#8E8D93]">
                      <th className="py-3 px-3 font-normal uppercase tracking-[0.06em]">Feature</th>
                      <th className="py-3 px-3 font-normal uppercase tracking-[0.06em] text-center">1 Month</th>
                      <th className="py-3 px-3 font-normal uppercase tracking-[0.06em] text-center">3 Months</th>
                      <th className="py-3 px-3 font-normal uppercase tracking-[0.06em] text-center text-[#8B5CF6]">6 Months</th>
                      <th className="py-3 px-3 font-normal uppercase tracking-[0.06em] text-center">12 Months</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F1B24]">
                    {comparisonMatrix.map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3 px-3 font-normal text-[#ECEBEE]">{row.feature}</td>
                        {(["monthly", "quarterly", "halfYearly", "annual"] as const).map((col) => (
                          <td key={col} className="py-3 px-3 text-center">
                            {typeof row[col] === "boolean" ? (
                              row[col] ? (
                                <Check className="w-4 h-4 text-[#8B5CF6] mx-auto" />
                              ) : (
                                <span className="text-[#6B696E]">—</span>
                              )
                            ) : (
                              <span className="font-light text-[#ECEBEE]">{row[col]}</span>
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
