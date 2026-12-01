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
      className="scroll-mt-20 py-12 sm:py-16 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div data-transform-header className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] font-normal text-white/75 mb-3">
            03 · Member Outcomes
          </span>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
            Real people. Real consistency.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#A1A1AA]">
            Documented before-and-after transformations from Kapadvanj members.
          </p>
        </div>

        {/* Before & After Split Gallery */}
        <div className="mt-5 flex sm:hidden items-center justify-between text-[11px] text-[#A1A1AA]">
          <span>{memberTransformations.length} Verified Transformations</span>
          <span className="text-[#FF7A00]">Swipe →</span>
        </div>
        <div
          data-transform-grid
          className="mt-3 sm:mt-7 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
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
                className="w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-center group bg-[#111111] border border-white/10 hover:border-white/25 rounded-xl p-3 space-y-3 transition-colors"
              >
                {/* Single Combined Before & After Image Frame */}
                <div className="relative grid grid-cols-2 gap-[1px] h-44 sm:h-48 rounded-lg overflow-hidden bg-white/10">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={visuals.before}
                      alt={`${member.name} Before`}
                      fill
                      sizes="(max-width: 640px) 39vw, (max-width: 1024px) 25vw, 13vw"
                      className="object-cover grayscale brightness-90 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-[#2B2B2B]/90 text-[10px] font-normal text-white/80">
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
                    <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-white text-[10px] font-semibold text-black">
                      After
                    </span>
                  </div>
                </div>

                {/* Member Info */}
                <div>
                  <span className="text-[11px] font-medium text-[#FF7A00] block truncate">
                    {member.membershipDuration}
                  </span>
                  <h3 className="text-sm font-semibold tracking-[-0.01em] text-white mt-0.5 truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-normal text-[#A1A1AA] mt-1 leading-relaxed line-clamp-2">
                    {visuals.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/results"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
          >
            <span>Read Full Member Stories</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
