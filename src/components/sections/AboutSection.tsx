import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 sm:scroll-mt-20 relative py-24 sm:py-32 bg-[#F5F5F7] text-[#1D1D1F] border-b border-[#E5E7EB]">
      {/* Legacy Anchor preservation */}
      <div id="philosophy" className="absolute -top-20 pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Eyebrow */}
        <div className="mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            The Le Zara Philosophy
          </span>
        </div>

        {/* Editorial Two-Column Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] leading-[1.1]">
              More than a workout. <br />
              <span className="text-[#0071E3]">A place to grow.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#1D1D1F]/80 font-normal leading-relaxed">
              <p>
                Fitness is an ongoing practice of health, mental vitality, and confidence.
                At Le Zara, we have created an environment that removes intimidation and replaces
                it with biomechanical precision, clean modern architecture, and respectful community culture.
              </p>
              <p>
                Whether you are stepping into a gym for the very first time or progressing your strength
                milestones, our floor coaches and curated spaces ensure every movement is safe, focused, and enjoyable.
              </p>
            </div>

            {/* Apple Stat / Feature Cards */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-sm">
                <span className="font-display text-3xl font-bold text-[#1D1D1F] block">
                  5,000+
                </span>
                <span className="text-xs text-[#86868B] mt-1 block">
                  Sq. ft world-class facility
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-sm">
                <span className="font-display text-3xl font-bold text-[#0071E3] block">
                  100%
                </span>
                <span className="text-xs text-[#86868B] mt-1 block">
                  Certified floor coaching
                </span>
              </div>
            </div>

            {/* Primary Action */}
            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
              <WhatsAppButton
                type="freeVisit"
                variant="primary"
                size="md"
              >
                Arrange a Visit
              </WhatsAppButton>

              <Link
                href="/club"
                className="apple-btn-secondary inline-flex items-center gap-1.5"
              >
                <span>Explore The Club</span>
                <ArrowRight className="w-4 h-4 text-[#86868B]" />
              </Link>
            </div>
          </div>

          {/* Right: Architectural Gym Photograph */}
          <div className="lg:col-span-6">
            <div
              className="relative aspect-[4/5] sm:aspect-[4/3] rounded-3xl overflow-hidden bg-white shadow-sm border border-[#E5E7EB]"
              style={{ position: "relative" }}
            >
              <Image
                src="/images/about/about-main.jpg"
                alt="Modern training floor at Le Zara Fitness Kapadvanj"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover apple-image-hover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
