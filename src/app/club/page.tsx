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
      <main className="flex-1 pt-24 bg-white text-[#1D1D1F]">
        {/* Page Hero Header */}
        <section className="py-16 sm:py-24 bg-[#F5F5F7] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Facility & Infrastructure
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#1D1D1F] leading-[1.05]">
                The Club. <br />
                Designed for movement.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#1D1D1F]/70 font-normal leading-relaxed">
                Step inside our 5,000 sq. ft fitness club in Kapadvanj. Engineered with high airflow,
                natural daylight, commercial-grade biomechanical equipment, and an ego-free atmosphere.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <WhatsAppButton type="freeVisit" variant="primary" size="md">
                  Book a Facility Walkthrough
                </WhatsAppButton>
                <Link
                  href="/visit"
                  className="apple-btn-secondary"
                >
                  Location & Hours
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* About the Club Overview */}
        <section className="py-20 sm:py-28 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block">
                  About Le Zara
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
                  Built for the community of Kapadvanj.
                </h2>
                <p className="text-base text-[#1D1D1F]/80 leading-relaxed font-normal">
                  Founded with a vision to bring international fitness standards to Gujarat, LE ZARA FITNESS
                  was built from the ground up to be different from crowded, sweaty commercial gyms.
                </p>
                <p className="text-base text-[#1D1D1F]/80 leading-relaxed font-normal">
                  We organized the floor into dedicated functional zones: a heavy resistance wing, an Olympic
                  free-weights enclave, an open agility turf lane, and a private movement assessment studio.
                  Every station allows lifters to exercise with ample breathing room.
                </p>

                <div className="pt-4 grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB]">
                    <span className="font-display text-2xl font-bold text-[#1D1D1F] block">5,000+</span>
                    <span className="text-xs text-[#86868B]">Sq. ft training floor</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB]">
                    <span className="font-display text-2xl font-bold text-[#0071E3] block">100%</span>
                    <span className="text-xs text-[#86868B]">Commercial equipment</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#F5F5F7] border border-[#E5E7EB] shadow-sm"
                  style={{ position: "relative" }}
                >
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
        <section className="py-20 sm:py-28 bg-[#F5F5F7] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mb-16">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Zoning & Equipment
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1D1D1F]">
                Explore every training zone.
              </h2>
              <p className="mt-3 text-base text-[#1D1D1F]/70">
                Detailed breakdowns of our equipment specifications and training environments.
              </p>
            </div>

            <div className="space-y-16">
              {clubFacilities.map((fac, idx) => (
                <div
                  key={fac.id}
                  className="bg-white rounded-3xl border border-[#E5E7EB] overflow-hidden p-6 sm:p-10 shadow-sm"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-6 space-y-4">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] text-[#0071E3] border border-[#E5E7EB] inline-block">
                        {fac.category}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                        {fac.name}
                      </h3>
                      <p className="text-sm font-medium text-[#0071E3]">
                        {fac.headline}
                      </p>
                      <p className="text-sm text-[#1D1D1F]/75 leading-relaxed font-normal">
                        {fac.description}
                      </p>

                      <div className="pt-3">
                        <span className="text-xs font-semibold text-[#1D1D1F] block mb-2 uppercase tracking-wide">
                          Equipment Provided:
                        </span>
                        <ul className="space-y-1.5">
                          {fac.equipmentList.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-[#1D1D1F]/80">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0071E3] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div
                        className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F5F5F7] border border-[#E5E7EB]"
                        style={{ position: "relative" }}
                      >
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
        <section className="py-20 sm:py-28 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mb-14">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Safety & Cleanliness
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
                Verified hygiene & maintenance.
              </h2>
              <p className="mt-3 text-base text-[#1D1D1F]/70">
                A clean, safe environment is essential for productive workouts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hygienePractices.map((prac) => (
                <div
                  key={prac.title}
                  className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB] flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <ShieldCheck className="w-6 h-6 text-[#0071E3]" />
                    <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                      {prac.title}
                    </h3>
                    <p className="text-xs text-[#1D1D1F]/70 leading-relaxed font-normal">
                      {prac.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="py-20 bg-[#F5F5F7]">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
              Ready to see the facility in person?
            </h2>
            <p className="text-base text-[#1D1D1F]/70 max-w-xl mx-auto">
              Arrange an informal visit to tour the floor, try the machines, and meet our coaches.
            </p>
            <div className="pt-2">
              <WhatsAppButton type="freeVisit" variant="primary" size="lg">
                Book a Free Visit on WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
