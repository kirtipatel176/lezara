"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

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
      className="relative min-h-[84svh] sm:min-h-[92vh] flex items-center justify-center bg-black text-white overflow-hidden border-b border-white/10"
    >
      {/* Full-Bleed Screen Movie Glow + Architectural Video */}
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
          className="w-full h-full object-cover opacity-50 brightness-[0.32]"
        >
          <source src="/videos/gym-hero.mp4" type="video/mp4" />
        </video>
        <Image
          src="/images/hero/hero-glow-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center mix-blend-screen opacity-90 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
      </div>

      {/* Centered Screen Movie Hero Lockup */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-16 sm:pt-32 sm:pb-20 text-center">
        <div className="flex flex-col items-center">
          {/* Glowing App / Club Icon Box */}
          <div
            data-hero-animate
            className="w-14 h-14 rounded-2xl bg-[#111111]/90 border border-white/20 flex items-center justify-center mb-5 shadow-[0_0_32px_rgba(47,128,255,0.28),0_0_32px_rgba(255,122,0,0.25)]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
              <path
                d="M9 12V28H18"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20 12H30L20.5 28H30.5"
                stroke="#FF7A00"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <Link
            href="#facilities"
            data-hero-animate
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1C1C1E]/90 border border-white/15 text-[11px] sm:text-xs font-normal text-white/75 hover:text-white hover:border-white/30 transition-colors mb-5"
          >
            <span>5,000 sq. ft Club</span>
            <span className="text-white/40">·</span>
            <span className="text-white font-medium">Kapadvanj</span>
            <span aria-hidden="true">→</span>
          </Link>

          <h1
            data-hero-animate
            className="font-black text-4xl sm:text-6xl lg:text-[64px] tracking-[-0.04em] leading-[1.05] text-white max-w-3xl"
          >
            Transform your discipline into results.
          </h1>

          <p
            data-hero-animate
            className="mt-4 sm:mt-5 text-sm sm:text-lg font-medium text-[#A1A1AA] max-w-xl leading-relaxed tracking-[-0.01em]"
          >
            Commercial strength and cardio equipment, certified floor coaches, and a calm, focused training community.
          </p>

          {/* Rating / Social Proof */}
          <div
            data-hero-animate
            className="mt-5 inline-flex items-center gap-2 text-xs text-white/80"
          >
            <span className="text-[#FF7A00] tracking-tight" aria-hidden="true">
              ★★★★★
            </span>
            <span className="font-medium">Trusted by 500+ Kapadvanj members</span>
          </div>

          {/* Primary White Pill CTA */}
          <div data-hero-animate className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <WhatsAppButton
              type="freeVisit"
              variant="primary"
              size="md"
              className="h-[44px] sm:h-[46px] px-7 rounded-full text-sm font-semibold"
            >
              Book a Free Visit
            </WhatsAppButton>

            <Link
              href="#facilities"
              className="inline-flex items-center justify-center gap-1.5 px-5 h-[44px] sm:h-[46px] rounded-full bg-white/5 border border-white/15 hover:border-white/40 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <span>Explore Club</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#FF7A00]" />
            </Link>
          </div>

          {/* Subtle Micro Feature Row */}
          <div
            data-hero-animate
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-white/45"
          >
            <span>₹0 Joining Fee</span>
            <span>Certified Coaches</span>
            <span>Mon–Sat 6 AM – 10 PM</span>
            <span>Steam &amp; Lockers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
