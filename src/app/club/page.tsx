import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { clubFacilities, hygienePractices } from "@/data/facilities";

export const metadata = {
  title: "The Club & Facilities | LE ZARA FITNESS Kapadvanj",
  description:
    "Explore the 5,000 sq. ft facility at LE ZARA FITNESS, Kapadvanj. Biomechanical strength equipment, Olympic free weights, cardio deck, functional sprint turf, and luxury steam amenities.",
};

export default function ClubPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-black text-white">
        {/* Page Hero Header */}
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
              Facility &amp; Infrastructure
            </span>
            <h1 className="font-black text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.06] text-white">
              The Club. Designed for movement.
            </h1>
            <p className="mt-4 text-sm sm:text-lg font-medium text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
              Step inside our 5,000 sq. ft fitness club in Kapadvanj. Engineered with high airflow, natural daylight, commercial-grade biomechanical equipment, and an ego-free atmosphere.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <WhatsAppButton
                type="freeVisit"
                variant="primary"
                size="md"
                className="h-[44px] px-6 rounded-full text-sm font-semibold"
              >
                Book a Facility Walkthrough
              </WhatsAppButton>
              <Link
                href="/visit"
                className="inline-flex items-center justify-center px-5 h-[44px] rounded-full bg-white/5 border border-white/15 hover:border-white/40 text-sm font-medium text-white transition-colors"
              >
                Location &amp; Hours
              </Link>
            </div>
          </div>
        </section>

        {/* About the Club Overview */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75">
                  About Le Zara
                </span>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.04em] text-white leading-tight">
                  Built for the community of Kapadvanj.
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Founded with a vision to bring international fitness standards to Gujarat, LE ZARA FITNESS was built from the ground up to be different from crowded commercial gyms.
                </p>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  We organized the floor into dedicated zones: heavy resistance, Olympic free weights, an open agility turf lane, and a private coaching studio.
                </p>

                <div className="pt-2 grid grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-xl bg-black border border-white/10">
                    <span className="text-2xl font-semibold tracking-[-0.02em] text-white block">5,000+</span>
                    <span className="text-xs text-[#A1A1AA]">Sq. ft training floor</span>
                  </div>
                  <div className="p-4 rounded-xl bg-black border border-white/10">
                    <span className="text-2xl font-semibold tracking-[-0.02em] text-[#FF7A00] block">100%</span>
                    <span className="text-xs text-[#A1A1AA]">Commercial equipment</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black border border-white/10">
                  <Image
                    src="/images/about/about-main.jpg"
                    alt="Le Zara Fitness main floor overview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Facilities Breakdown */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-3">
                Zoning &amp; Equipment
              </span>
              <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
                Explore every training zone.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
                Detailed breakdowns of our equipment specifications and training environments.
              </p>
            </div>

            <div className="space-y-6">
              {clubFacilities.map((fac) => (
                <div
                  key={fac.id}
                  className="bg-[#111111] rounded-2xl border border-white/10 hover:border-white/20 overflow-hidden p-5 sm:p-8 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    <div className="lg:col-span-6 space-y-3.5">
                      <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#1C1C1E] text-[#FF7A00] border border-white/10 inline-block">
                        {fac.category}
                      </span>
                      <h3 className="text-xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
                        {fac.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#2F80FF]">
                        {fac.headline}
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        {fac.description}
                      </p>

                      <div className="pt-2">
                        <span className="text-xs font-semibold text-white block mb-2">
                          Equipment Provided:
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {fac.equipmentList.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-white/80">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2F80FF] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black border border-white/10">
                        <Image
                          src={fac.image}
                          alt={fac.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hygiene and Maintenance Practices */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-3">
                Safety &amp; Cleanliness
              </span>
              <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
                Verified hygiene &amp; maintenance.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
                A clean, safe environment is essential for productive workouts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {hygienePractices.map((prac) => (
                <div
                  key={prac.title}
                  className="p-5 rounded-xl bg-[#111111] border border-white/10 space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-[#2F80FF]" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    {prac.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {prac.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 sm:p-10 text-center space-y-5">
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.04em] text-white">
                Ready to see the facility in person?
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto">
                Arrange an informal visit to tour the floor, try the machines, and meet our coaches.
              </p>
              <div className="pt-1">
                <WhatsAppButton
                  type="freeVisit"
                  variant="primary"
                  size="lg"
                  className="h-[44px] px-7 rounded-full text-sm font-semibold"
                >
                  Book a Free Visit on WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
