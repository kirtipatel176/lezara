"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { businessData } from "@/data/business";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-animate]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[78svh] sm:min-h-[88svh] lg:min-h-[92vh] flex items-end bg-[#09080A] text-[#ECEBEE] overflow-hidden border-b border-[#1F1B24]"
    >
      {/* Full-Bleed Architectural Video */}
      <div ref={bgRef} className="absolute inset-0 z-0 scale-105 will-change-transform">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero/hero-poster.jpg"
          aria-hidden="true"
          className="w-full h-full object-cover brightness-[0.5]"
        >
          <source src="/videos/gym-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#09080A] via-[#09080A]/60 to-[#09080A]/35" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-20 pt-28 sm:pt-36">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-10">
          <div className="max-w-3xl">
            <p data-hero-animate className="text-[11px] sm:text-xs font-normal uppercase tracking-[0.12em] text-[#8E8D93] mb-3 sm:mb-4">
              {businessData.name} · Kapadvanj
            </p>

            <h1 data-hero-animate className="font-light text-[2rem] sm:text-5xl lg:text-[4.25rem] tracking-[0.02em] sm:tracking-[0.03em] leading-[1.1] text-[#ECEBEE]">
              Transform your discipline into results.
            </h1>

            <p data-hero-animate className="mt-3.5 sm:mt-5 text-sm sm:text-lg font-light text-[#8E8D93] max-w-xl leading-relaxed">
              A 5,000 sq. ft training club with commercial strength and cardio equipment, certified floor coaches, and a calm, focused community.
            </p>

            <div data-hero-animate className="mt-6 sm:mt-9 grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <WhatsAppButton
                type="freeVisit"
                variant="primary"
                size="md"
                className="justify-center h-[46px] sm:h-[51px] px-3 sm:px-5 text-[13px] sm:text-[14px]"
              >
                Book Free Visit
              </WhatsAppButton>

              <Link
                href="#facilities"
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-3 h-[46px] sm:h-[51px] rounded-none bg-[#121014]/85 border border-[#374151] hover:border-[#8B5CF6] text-[13px] sm:text-[14px] font-normal text-[#ECEBEE] transition-colors"
              >
                <span>Facilities</span>
                <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8B5CF6]" />
              </Link>
            </div>
          </div>

          <div data-hero-animate className="text-xs font-light text-[#8E8D93] flex sm:block items-center justify-between gap-2 lg:text-right border-t border-[#1F1B24] pt-3.5 lg:border-t-0 lg:pt-0">
            <p className="font-normal text-[#ECEBEE] tracking-[0.03em]">Mon – Sat · 6 AM – 10 PM</p>
            <p>Sun · 7 AM – 1 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
