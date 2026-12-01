import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, TrendingUp } from "lucide-react";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { memberResults, progressCategories } from "@/data/results";

export const metadata = {
  title: "Member Results & Stories | LE ZARA FITNESS Kapadvanj",
  description:
    "Real member progress, strength milestones, and health transformations at LE ZARA FITNESS Kapadvanj. Honest member stories without fabricated claims.",
};

export default function ResultsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-black text-white">
        {/* Page Hero */}
        <section className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 bg-black overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 pointer-events-none">
            <Image
              src="/images/hero/hero-glow-bg.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center mix-blend-screen opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-xs font-normal text-white/75 mb-4">
              Authentic Progress
            </span>
            <h1 className="font-black text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.06] text-white">
              Results &amp; Member Stories. Real people, real consistency.
            </h1>
            <p className="mt-4 text-sm sm:text-lg font-medium text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
              Sustainable lifestyle habits, joint health, and progressive strength—not unrealistic crash diets. Read how Kapadvanj residents built lasting vitality at Le Zara.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <WhatsAppButton
                type="freeVisit"
                variant="primary"
                size="md"
                className="h-[44px] px-6 rounded-full text-sm font-semibold"
              >
                Start Your Journey
              </WhatsAppButton>
              <Link
                href="/club"
                className="inline-flex items-center justify-center px-5 h-[44px] rounded-full bg-white/5 border border-white/15 hover:border-white/40 text-sm font-medium text-white transition-colors"
              >
                Explore The Club
              </Link>
            </div>
          </div>
        </section>

        {/* Milestone Pillars */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {progressCategories.map((cat) => (
                <div
                  key={cat.title}
                  className="p-5 rounded-xl bg-[#111111] border border-white/10 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-[#2F80FF]" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Member Stories In-Depth */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-3">
                Documented Experiences
              </span>
              <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
                Stories from our members.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
                Shared with member consent. Focused on physical capability, stamina, and quality of life.
              </p>
            </div>

            <div className="space-y-6">
              {memberResults.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#111111] rounded-2xl border border-white/10 hover:border-white/20 p-5 sm:p-8 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Member Info & Portrait */}
                    <div className="lg:col-span-4 flex items-center lg:flex-col lg:items-start gap-4">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-black border border-white/10 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-[#2F80FF]">
                          {item.profession}
                        </p>
                        <span className="inline-block mt-1.5 text-[11px] font-medium text-[#FF7A00] bg-[#1C1C1E] px-2.5 py-0.5 rounded-full border border-white/10">
                          {item.membershipDuration}
                        </span>
                      </div>
                    </div>

                    {/* Member Story & Milestones */}
                    <div className="lg:col-span-8 space-y-4">
                      <div>
                        <span className="text-[11px] font-medium text-[#A1A1AA] block mb-1">
                          Primary Focus Area
                        </span>
                        <h4 className="text-base font-semibold text-white">
                          {item.focusArea}
                        </h4>
                      </div>

                      <blockquote className="text-xs sm:text-sm text-white/80 leading-relaxed bg-black p-4 sm:p-5 rounded-xl border border-white/10">
                        &ldquo;{item.story}&rdquo;
                      </blockquote>

                      <div>
                        <span className="text-xs font-semibold text-white block mb-2">
                          Key Milestones Achieved
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {item.keyMilestones.map((mile) => (
                            <li key={mile} className="flex items-start gap-2 text-xs text-white/80">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2F80FF] shrink-0 mt-0.5" />
                              <span>{mile}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Realistic Results & Consent Disclaimer */}
        <section className="py-10 sm:py-14 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 text-center space-y-3 text-xs text-[#A1A1AA] leading-relaxed">
              <div className="flex items-center justify-center gap-2 text-white font-semibold text-sm">
                <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
                <span>Consent &amp; Realistic Progress Disclosure</span>
              </div>
              <p>
                All member experiences published on this website are shared with approved member consent. Physical results, strength progressions, and weight management outcomes vary between individuals based on starting physical history, adherence to training schedules, genetic factors, sleep, and daily nutrition.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
