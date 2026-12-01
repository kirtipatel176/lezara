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
      className="scroll-mt-16 py-12 sm:py-16 bg-[#09080A] text-[#ECEBEE] border-b border-[#1F1B24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div data-trainers-header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#1F1B24]">
          <div>
            <span className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#8E8D93] block mb-1">
              04 · Coaching Team
            </span>
            <h2 className="text-2xl sm:text-4xl font-light tracking-[0.03em] leading-tight text-[#ECEBEE]">
              Certified Floor Trainers
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-light text-[#8E8D93] max-w-xs">
            Strength, mobility, and conditioning specialists on the floor daily.
          </p>
        </div>

        {/* Mobile Compact Rows / Desktop 4-Column Grid */}
        <div data-trainers-grid className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {clubTrainers.map((trainer) => (
            <div
              key={trainer.id}
              data-trainer-card
              className="group bg-[#121014] border border-[#1F1B24] hover:border-[#374151] rounded-lg p-3 sm:p-4 flex sm:flex-col gap-3.5 sm:gap-3 transition-colors"
            >
              {/* Portrait */}
              <div className="relative w-20 h-24 sm:w-full sm:h-48 shrink-0 rounded-sm overflow-hidden bg-[#09080A]">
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
                  <span className="text-[10px] font-normal uppercase tracking-[0.08em] text-[#8B5CF6] block truncate">
                    {trainer.experience.split(" Dedicated")[0]}
                  </span>
                  <h3 className="text-sm sm:text-base font-normal tracking-[0.02em] text-[#ECEBEE] mt-0.5 truncate">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-light text-[#8E8D93] mt-0.5 line-clamp-2">
                    {trainer.role}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#1F1B24] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-light text-[#6B696E] truncate">
                    {trainer.specializations[0]}
                  </span>
                  <WhatsAppButton
                    type="trainers"
                    customMessage={`Hello Le Zara Fitness, I would like to enquire about coaching with ${trainer.name}.`}
                    variant="link"
                    showArrow
                    className="text-xs text-[#8B5CF6] hover:text-[#ECEBEE] shrink-0"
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
