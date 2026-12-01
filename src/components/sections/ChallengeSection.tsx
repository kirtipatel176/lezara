import React from "react";
import Image from "next/image";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const milestones = [
  { week: "Week 01", title: "Movement Baseline", detail: "Posture & strength assessment" },
  { week: "Week 02", title: "Metabolic Ignition", detail: "4x structured floor sessions" },
  { week: "Week 03", title: "Progressive Overload", detail: "Compound lifts & turf intervals" },
  { week: "Week 04", title: "Measurable Peak", detail: "Body composition & PR check" },
];

export function ChallengeSection() {
  return (
    <section
      id="challenge"
      className="scroll-mt-20 relative py-24 sm:py-32 bg-[#101112] text-[#F5F3EE] overflow-hidden border-b border-white/10"
    >
      {/* Full-Width Athlete Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gallery/training-3.jpg"
          alt="30-Day Athletic Conditioning Challenge"
          fill
          sizes="100vw"
          className="object-cover brightness-[0.28] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080909] via-[#080909]/80 to-[#080909]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8F169]">
              <span className="w-2 h-2 rounded-full bg-[#C8F169]" />
              08 — Signature Challenge
            </span>

            <h2 className="font-condensed text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.92]">
              30 Days. <br />
              One Stronger{" "}
              <span className="font-serif-editorial italic font-semibold lowercase text-[#C6A66B]">
                You.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#A5A5A0] max-w-md leading-relaxed">
              Four guided weeks of coached strength, sled conditioning, and weekly accountability checkpoints. Open to new and active members.
            </p>

            <div className="pt-2">
              <WhatsAppButton
                type="training"
                customMessage="Hello Le Zara Fitness, I want to register for the 30 Days. One Stronger You. fitness challenge."
                variant="primary"
                size="md"
                className="!bg-[#C8F169] !text-[#080909] hover:!bg-[#d8f88e] !rounded-full !px-8 font-bold text-xs uppercase tracking-[0.1em]"
              >
                Register for Challenge
              </WhatsAppButton>
            </div>
          </div>

          {/* Gold Progress Markers */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {milestones.map((m) => (
              <div
                key={m.week}
                className="rounded-xl bg-[#101112]/75 backdrop-blur-md border border-[#C6A66B]/30 p-5 space-y-1.5"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6A66B]">
                  {m.week}
                </span>
                <h3 className="font-condensed text-xl font-bold uppercase text-[#F5F3EE]">
                  {m.title}
                </h3>
                <p className="text-xs text-[#A5A5A0]">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
