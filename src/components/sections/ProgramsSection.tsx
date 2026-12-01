"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const editorialPrograms = [
  {
    id: "strength",
    title: "Strength Training",
    tag: "01 · Power & Form",
    image: "/images/programs/program-strength.jpg",
    heightClass: "h-[400px] sm:h-[480px]",
    desc: "Barbell squats, deadlifts, and ISO-lateral resistance engineered for progressive overload and joint longevity.",
  },
  {
    id: "muscle",
    title: "Muscle Building",
    tag: "02 · Hypertrophy",
    image: "/images/facilities/free-weights.jpg",
    heightClass: "h-[360px] sm:h-[430px] sm:mt-10",
    desc: "Structured volume and mechanical tension using commercial plate-loaded stations and 2.5–50kg dumbbells.",
  },
  {
    id: "fatloss",
    title: "Weight Loss",
    tag: "03 · Metabolic",
    image: "/images/programs/program-fatloss.jpg",
    heightClass: "h-[400px] sm:h-[480px]",
    desc: "Sustainable caloric conditioning combining strength circuits, sled work, and realistic nutrition habits.",
  },
  {
    id: "functional",
    title: "Functional Training",
    tag: "04 · Mobility",
    image: "/images/programs/program-functional.jpg",
    heightClass: "h-[360px] sm:h-[430px] sm:mt-10",
    desc: "Multi-planar kettlebell, suspension, and core drills on our 20-metre shock-absorbent sprint turf.",
  },
  {
    id: "hiit",
    title: "HIIT",
    tag: "05 · Conditioning",
    image: "/images/gallery/training-3.jpg",
    heightClass: "h-[400px] sm:h-[480px]",
    desc: "High-output interval blocks on Assault AirBikes, Concept2 rowers, and weighted prowler sleds.",
  },
  {
    id: "cardio",
    title: "Cardio",
    tag: "06 · Endurance",
    image: "/images/programs/program-cardio.jpg",
    heightClass: "h-[360px] sm:h-[430px] sm:mt-10",
    desc: "Zone 2 aerobic base building on orthopaedic shock-absorbing treadmills with heart-rate telemetry.",
  },
];

export function ProgramsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof editorialPrograms)[number] | null>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section
      id="programs"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#101112] text-[#F5F3EE] overflow-hidden border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A66B] block mb-2">
              04 — Training Disciplines
            </span>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Find Your{" "}
              <span className="font-serif-editorial italic font-semibold lowercase text-[#C6A66B]">
                Strength.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll programs left"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#C6A66B] hover:text-[#E5C98D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll programs right"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#C6A66B] hover:text-[#E5C98D] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Editorial Gallery */}
        <div
          ref={railRef}
          className="mt-10 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 sm:gap-5 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4"
        >
          {editorialPrograms.map((prog) => (
            <button
              key={prog.id}
              type="button"
              onClick={() => setSelected(prog)}
              className={`group relative w-[76vw] sm:w-[300px] lg:w-[320px] shrink-0 snap-start rounded-2xl overflow-hidden text-left border border-white/10 hover:border-[#C6A66B]/60 transition-all cursor-pointer ${prog.heightClass}`}
            >
              <Image
                src={prog.image}
                alt={prog.title}
                fill
                sizes="(max-width: 640px) 76vw, 320px"
                className="object-cover transition-transform duration-700 group-hover:scale-108 brightness-[0.75]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080909] via-[#080909]/25 to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C98D]">
                  {prog.tag}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-3">
                <h3 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F5F3EE] leading-none">
                  {prog.title}
                </h3>
                <span className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-[#F5F3EE] group-hover:bg-[#C8F169] group-hover:text-[#080909] group-hover:border-[#C8F169] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Program Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#080909]/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#101112] border border-[#C6A66B]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="512px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101112] via-transparent to-black/40" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close program detail"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#C6A66B] hover:text-[#080909] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A66B]">
                {selected.tag}
              </span>
              <h3 className="font-condensed text-3xl font-bold uppercase text-[#F5F3EE]">
                {selected.title}
              </h3>
              <p className="text-sm text-[#A5A5A0] leading-relaxed">{selected.desc}</p>
              <div className="pt-2">
                <WhatsAppButton
                  type="training"
                  customMessage={`Hello Le Zara Fitness, I would like to know more about your ${selected.title} program.`}
                  variant="primary"
                  size="md"
                  className="w-full justify-center !bg-[#C8F169] !text-[#080909] !rounded-full font-bold text-xs uppercase tracking-wider"
                >
                  Enquire About {selected.title}
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
