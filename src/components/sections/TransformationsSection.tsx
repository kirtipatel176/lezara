"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { memberTransformations } from "@/data/transformations";

gsap.registerPlugin(ScrollTrigger);

const beforeAfterVisuals: Record<string, { before: string; after: string; summary: string }> = {
  "dr-hardik": {
    before: "/images/gallery/training-1.jpg",
    after: "/images/testimonials/member-1.jpg",
    summary: "90 kg deadlift · Zero lower back pain",
  },
  "pooja-patel": {
    before: "/images/programs/program-fatloss.jpg",
    after: "/images/testimonials/member-2.jpg",
    summary: "12 kg sustainable fat loss in 9 months",
  },
  "jignesh-desai": {
    before: "/images/gallery/training-3.jpg",
    after: "/images/testimonials/member-3.jpg",
    summary: "Resting heart rate dropped from 82 to 66 bpm",
  },
  "nidhi-vaghela": {
    before: "/images/programs/program-functional.jpg",
    after: "/images/testimonials/member-4.jpg",
    summary: "5 unassisted chin-ups · Pain-free posture",
  },
};

export function TransformationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-transform-header]", {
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

      gsap.from("[data-transform-card]", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-transform-grid]",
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
      id="transformations"
      className="scroll-mt-16 py-12 sm:py-16 bg-[#121014] text-[#ECEBEE] border-b border-[#1F1B24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div data-transform-header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#1F1B24]">
          <div>
            <span className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#8E8D93] block mb-1">
              03 · Member Outcomes
            </span>
            <h2 className="text-2xl sm:text-4xl font-light tracking-[0.03em] leading-tight text-[#ECEBEE]">
              Real People. Real Change.
            </h2>
          </div>

          <Link
            href="/results"
            className="inline-flex items-center gap-1.5 text-[13px] font-normal text-[#8E8D93] hover:text-[#ECEBEE] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Member Stories</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6]" />
          </Link>
        </div>

        {/* Before & After Split Gallery */}
        <div className="mt-4 flex sm:hidden items-center justify-between text-[11px] text-[#8E8D93]">
          <span>{memberTransformations.length} Verified Transformations</span>
          <span className="text-[#8B5CF6]">Swipe →</span>
        </div>
        <div
          data-transform-grid
          className="mt-3 sm:mt-6 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
        >
          {memberTransformations.map((member) => {
            const visuals = beforeAfterVisuals[member.id] ?? {
              before: "/images/gallery/training-1.jpg",
              after: member.image,
              summary: member.verifiedProgress,
            };

            return (
              <div
                key={member.id}
                data-transform-card
                className="w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-center group bg-[#09080A] border border-[#1F1B24] hover:border-[#374151] rounded-lg p-3 space-y-3 transition-colors"
              >
                {/* Single Combined Before & After Image Frame */}
                <div className="relative grid grid-cols-2 gap-[1px] h-44 sm:h-48 rounded-sm overflow-hidden bg-[#1F1B24]">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={visuals.before}
                      alt={`${member.name} Before`}
                      fill
                      sizes="(max-width: 640px) 39vw, (max-width: 1024px) 25vw, 13vw"
                      className="object-cover grayscale brightness-90 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-[#09080A]/85 border border-[#1F1B24] text-[10px] font-normal uppercase tracking-[0.06em] text-[#ECEBEE]">
                      Before
                    </span>
                  </div>

                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={visuals.after}
                      alt={`${member.name} After`}
                      fill
                      sizes="(max-width: 640px) 39vw, (max-width: 1024px) 25vw, 13vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2 right-2 z-10 px-2 py-0.5 bg-[#8B5CF6] text-[10px] font-normal uppercase tracking-[0.06em] text-[#09080A]">
                      After
                    </span>
                  </div>
                </div>

                {/* Member Info */}
                <div>
                  <span className="text-[10px] font-normal uppercase tracking-[0.08em] text-[#8B5CF6] block truncate">
                    {member.membershipDuration}
                  </span>
                  <h3 className="text-sm font-normal tracking-[0.02em] text-[#ECEBEE] mt-0.5 truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-light text-[#8E8D93] mt-1 leading-relaxed line-clamp-2">
                    {visuals.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
