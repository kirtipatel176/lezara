import React from "react";
import Image from "next/image";

const standardBadges = [
  { label: "Premium Equipment", pos: "top-6 left-4 sm:left-8" },
  { label: "Certified Trainers", pos: "top-1/3 right-4 sm:-right-6" },
  { label: "Personal Attention", pos: "bottom-24 left-4 sm:-left-6" },
  { label: "Hospital-Grade Hygiene", pos: "bottom-8 right-4 sm:right-10" },
];

export function WhyChooseSection() {
  return (
    <section
      id="standard"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#F5F3EE] text-[#101112] overflow-hidden border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Asymmetric Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A66B] block">
              03 — The Difference
            </span>

            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.96] text-[#101112]">
              Not Just A Gym. <br />
              <span className="font-serif-editorial italic font-semibold lowercase text-[#8f713e]">
                A Different Standard.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#292B2D]/80 leading-relaxed max-w-md">
              Built for people who value precision biomechanics, quiet discipline, immaculate floors, and coaching that respects your body.
            </p>

            {/* Minimal Typographic Pillars */}
            <div className="pt-4 border-t border-black/10 grid grid-cols-2 gap-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#101112]">
              <span>01 · Fitness Community</span>
              <span>02 · Zero Crowding</span>
              <span>03 · Daily Sanitization</span>
              <span>04 · Real Coaching</span>
            </div>
          </div>

          {/* Right: Oversized Architectural Photo + Overlapping Detail + Floating Labels */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/about/about-main.jpg"
                alt="Le Zara Fitness Architectural Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              {/* Floating Feature Labels */}
              {standardBadges.map((badge) => (
                <div
                  key={badge.label}
                  className={`hidden sm:inline-flex absolute ${badge.pos} items-center gap-2 px-4 py-2 rounded-full bg-[#101112]/80 backdrop-blur-md border border-[#C6A66B]/40 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F3EE] shadow-lg`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8F169]" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Overlapping Secondary Detail Frame */}
            <div className="hidden md:block absolute -bottom-8 -left-10 w-52 aspect-[4/3] rounded-xl overflow-hidden border-4 border-[#F5F3EE] shadow-2xl">
              <Image
                src="/images/about/about-detail.jpg"
                alt="Equipment Precision Detail"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>

            {/* Mobile Feature Pills */}
            <div className="mt-4 flex flex-wrap gap-2 sm:hidden">
              {["Premium Equipment", "Certified Trainers", "Personal Attention", "Hygiene", "Fitness Community"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-[#101112] text-[#F5F3EE] text-[10px] font-semibold uppercase tracking-wider"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
