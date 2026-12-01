"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { memberResults } from "@/data/results";

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = memberResults[activeIdx];

  return (
    <section
      id="community"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#F5F3EE] text-[#101112] border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A66B] block mb-2">
              07 — Member Voices
            </span>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Their Journey.{" "}
              <span className="font-serif-editorial italic font-semibold lowercase text-[#8f713e]">
                Their Words.
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#101112] text-[#F5F3EE] self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-[#C6A66B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold">4.9 / 5.0</span>
            <span className="text-[11px] text-[#A5A5A0]">150+ Google Reviews</span>
          </div>
        </div>

        {/* Asymmetric Editorial Storytelling */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-[400px] mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C98D]">
                  {current.focusArea}
                </span>
                <p className="font-condensed text-2xl font-bold uppercase text-white mt-0.5">
                  {current.name}
                </p>
                <p className="text-xs text-white/75">{current.profession}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <blockquote className="font-serif-editorial italic text-2xl sm:text-4xl text-[#101112] leading-snug">
              &ldquo;{current.story}&rdquo;
            </blockquote>

            <div className="pt-6 border-t border-black/10 flex flex-wrap items-center gap-3">
              {memberResults.slice(0, 4).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    idx === activeIdx
                      ? "bg-[#101112] text-[#F5F3EE]"
                      : "bg-white/70 text-[#292B2D] border border-black/10 hover:border-black/30"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
