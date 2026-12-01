"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clubTrainers } from "@/data/trainers";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

gsap.registerPlugin(ScrollTrigger);

export function TrainersSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-trainers-header]", {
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

      gsap.from("[data-trainer-card]", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-trainers-grid]",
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
      id="trainers"
      className="scroll-mt-20 py-12 sm:py-16 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div data-trainers-header className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] font-normal text-white/75 mb-3">
            04 · Coaching Team
          </span>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
            Certified coaches on the floor daily.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#A1A1AA]">
            Strength, mobility, and conditioning specialists guiding every session.
          </p>
        </div>

        {/* Mobile Compact Rows / Desktop 4-Column Grid */}
        <div data-trainers-grid className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {clubTrainers.map((trainer) => (
            <div
              key={trainer.id}
              data-trainer-card
              className="group bg-[#111111] border border-white/10 hover:border-white/25 rounded-xl p-3 sm:p-4 flex sm:flex-col gap-3.5 sm:gap-3 transition-colors"
            >
              {/* Portrait */}
              <div className="relative w-20 h-24 sm:w-full sm:h-48 shrink-0 rounded-lg overflow-hidden bg-black">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  sizes="(max-width: 640px) 80px, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Details */}
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <span className="text-[11px] font-medium text-[#FF7A00] block truncate">
                    {trainer.experience.split(" Dedicated")[0]}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold tracking-[-0.01em] text-white mt-0.5 truncate">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-normal text-[#A1A1AA] mt-0.5 line-clamp-2">
                    {trainer.role}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-normal text-white/50 truncate">
                    {trainer.specializations[0]}
                  </span>
                  <WhatsAppButton
                    type="trainers"
                    customMessage={`Hello Le Zara Fitness, I would like to enquire about coaching with ${trainer.name}.`}
                    variant="link"
                    showArrow
                    className="text-xs text-[#2F80FF] hover:text-white shrink-0"
                  >
                    Enquire
                  </WhatsAppButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
