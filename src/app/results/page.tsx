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
      <main className="flex-1 pt-24 bg-white text-[#1D1D1F]">
        {/* Page Hero */}
        <section className="py-16 sm:py-24 bg-[#F5F5F7] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Authentic Progress
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#1D1D1F] leading-[1.05]">
                Results & Member Stories. <br />
                Real people, real consistency.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#1D1D1F]/70 font-normal leading-relaxed">
                We believe in sustainable lifestyle habits, joint health, and progressive strength—not
                unrealistic 30-day crash diets or fabricated claims. Read how Kapadvanj residents have built
                lasting vitality at Le Zara.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <WhatsAppButton type="freeVisit" variant="primary" size="md">
                  Start Your Journey
                </WhatsAppButton>
                <Link href="/club" className="apple-btn-secondary">
                  Explore The Club
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Milestone Pillars */}
        <section className="py-16 sm:py-20 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {progressCategories.map((cat) => (
                <div
                  key={cat.title}
                  className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB] space-y-2"
                >
                  <TrendingUp className="w-5 h-5 text-[#0071E3]" />
                  <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#1D1D1F]/70 leading-relaxed font-normal">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Member Stories In-Depth */}
        <section className="py-20 sm:py-28 bg-[#F5F5F7] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mb-16">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Documented Experiences
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1D1D1F]">
                Stories from our members.
              </h2>
              <p className="mt-3 text-base text-[#1D1D1F]/70">
                Shared with member consent. Focused on physical capability, stamina, and quality of life.
              </p>
            </div>

            <div className="space-y-12">
              {memberResults.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-[#E5E7EB] p-8 sm:p-10 shadow-sm"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Member Info & Portrait */}
                    <div className="lg:col-span-4 flex items-center lg:flex-col lg:items-start gap-4">
                      <div
                        className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#F5F5F7] border border-[#E5E7EB] shrink-0"
                        style={{ position: "relative" }}
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-[#0071E3]">
                          {item.profession}
                        </p>
                        <span className="inline-block mt-1 text-[11px] font-medium text-[#86868B] bg-[#F5F5F7] px-2.5 py-0.5 rounded-full border border-[#E5E7EB]">
                          {item.membershipDuration}
                        </span>
                      </div>
                    </div>

                    {/* Member Story & Milestones */}
                    <div className="lg:col-span-8 space-y-4">
                      <div>
                        <span className="text-xs font-semibold text-[#86868B] uppercase tracking-wide block mb-1">
                          Primary Focus Area:
                        </span>
                        <h4 className="font-display text-lg font-semibold text-[#1D1D1F]">
                          {item.focusArea}
                        </h4>
                      </div>

                      <blockquote className="text-sm sm:text-base text-[#1D1D1F]/80 leading-relaxed font-normal italic bg-[#F5F5F7] p-5 rounded-2xl border border-[#E5E7EB]">
                        &ldquo;{item.story}&rdquo;
                      </blockquote>

                      <div>
                        <span className="text-xs font-semibold text-[#1D1D1F] block mb-2 uppercase tracking-wide">
                          Key Milestones Achieved:
                        </span>
                        <ul className="space-y-1.5">
                          {item.keyMilestones.map((mile) => (
                            <li key={mile} className="flex items-start gap-2 text-xs text-[#1D1D1F]/85">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0071E3] shrink-0 mt-0.5" />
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
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-4 text-xs text-[#86868B] leading-relaxed">
            <div className="flex items-center justify-center gap-2 text-[#1D1D1F] font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
              <span>Consent & Realistic Progress Disclosure</span>
            </div>
            <p>
              All member experiences published on this website are shared with approved member consent.
              Physical results, strength progressions, and weight management outcomes vary between individuals based
              on starting physical history, adherence to training schedules, genetic factors, sleep, and daily nutrition.
              LE ZARA FITNESS does not guarantee specific rapid transformations; our coaching methodology focuses on safe,
              long-term, progressive lifestyle adaptations.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
