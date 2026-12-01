"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { equipmentCatalog, equipmentCategories } from "@/data/equipment";
import { clubFacilities } from "@/data/facilities";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const zoneShortSummary: Record<string, string> = {
  "strength-floor": "ISO-lateral presses, cable crossovers & leg press",
  "free-weights": "2.5–50kg urethane dumbbells, power cages & bumper plates",
  "cardio-deck": "Shock-absorbing treadmills, Assault bikes & Concept2 rowers",
  "functional-turf": "20m dual-lane sprint track, sleds & kettlebells",
  "private-studio": "Dedicated space for 1-on-1 coaching & mobility",
  "amenities-hygiene": "Digital passcode lockers, hot showers & steam suite",
};

export function FacilitiesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredEquipment =
    selectedCategory === "all"
      ? []
      : equipmentCatalog.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-facilities-header]", {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-facility-card]", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section
      ref={sectionRef}
      id="facilities"
      className="scroll-mt-16 py-12 sm:py-16 bg-[#121014] text-[#ECEBEE] border-b border-[#1F1B24]"
    >
      <div id="environment" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div data-facilities-header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#1F1B24]">
          <div>
            <span className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#8E8D93] block mb-1">
              01 · Training Environment
            </span>
            <h2 className="text-2xl sm:text-4xl font-light tracking-[0.03em] leading-tight text-[#ECEBEE]">
              Facilities &amp; Equipment
            </h2>
          </div>

          <Link
            href="/club"
            className="inline-flex items-center gap-1.5 text-[13px] font-normal text-[#8E8D93] hover:text-[#ECEBEE] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Full Equipment Specs</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6]" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex overflow-x-auto no-scrollbar items-center gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {equipmentCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "text-xs font-normal tracking-[0.04em] px-3.5 py-2 rounded-none transition-colors cursor-pointer whitespace-nowrap shrink-0",
                selectedCategory === cat.id
                  ? "bg-[#8B5CF6] text-[#09080A]"
                  : "bg-[#09080A] text-[#8E8D93] border border-[#1F1B24] hover:border-[#374151] hover:text-[#ECEBEE]"
              )}
            >
              {cat.id === "all" ? "All Zones" : cat.label}
            </button>
          ))}
        </div>

        {/* Mobile Horizontal Snap Strip / Desktop Compact 3-Column Grid */}
        <div ref={gridRef}>
          <div className="mt-4 flex sm:hidden items-center justify-between text-[11px] text-[#8E8D93]">
            <span>
              {selectedCategory === "all"
                ? `${clubFacilities.length} Dedicated Zones`
                : `${filteredEquipment.length} Equipment Items`}
            </span>
            <span className="text-[#8B5CF6]">Swipe →</span>
          </div>
          {selectedCategory === "all" ? (
            <div className="mt-3 sm:mt-6 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
              {clubFacilities.map((facility) => (
                <div
                  key={facility.id}
                  data-facility-card
                  className="w-[74vw] max-w-[270px] sm:w-auto sm:max-w-none shrink-0 snap-center group space-y-2.5 bg-[#09080A] border border-[#1F1B24] hover:border-[#374151] rounded-lg p-3 transition-colors"
                >
                  <div className="relative h-36 sm:h-40 rounded-sm overflow-hidden bg-[#121014]">
                    <Image
                      src={facility.image}
                      alt={facility.name}
                      fill
                      sizes="(max-width: 640px) 74vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-normal tracking-[0.02em] text-[#ECEBEE] leading-snug">
                      {facility.name}
                    </h3>
                    <p className="text-xs font-light text-[#8E8D93] mt-1 leading-relaxed line-clamp-2">
                      {zoneShortSummary[facility.id] ?? facility.headline}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 sm:mt-6 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
              {filteredEquipment.map((item) => (
                <div
                  key={item.id}
                  data-facility-card
                  className="w-[74vw] max-w-[270px] sm:w-auto sm:max-w-none shrink-0 snap-center group space-y-2.5 bg-[#09080A] border border-[#1F1B24] hover:border-[#374151] rounded-lg p-3 transition-colors"
                >
                  <div className="relative h-36 sm:h-40 rounded-sm overflow-hidden bg-[#121014]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 74vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-normal tracking-[0.02em] text-[#ECEBEE] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs font-light text-[#8E8D93] mt-1 line-clamp-1">
                      {item.specs.slice(0, 2).join(" · ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
