import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Car,
  CheckCircle2,
  ArrowUpRight,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { gymData } from "@/data/gym";

export const metadata = {
  title: "Visit Us & Location | LE ZARA FITNESS Kapadvanj",
  description:
    "Find LE ZARA FITNESS in Kapadvanj, Gujarat. Club address, operating hours, directions, parking info, first-visit checklist, and book your complimentary facility tour.",
};

export default function VisitPage() {
  const visitFaqs = [
    {
      q: "Do I need an appointment to visit, or can I walk in?",
      a: "Walk-ins are always warmly welcomed during all opening hours! However, letting us know in advance via WhatsApp ensures a senior trainer is reserved to give you a personalized 15-minute walkthrough and answer all your questions.",
    },
    {
      q: "Is there any fee or obligation for the initial tour?",
      a: "None whatsoever. Your initial facility tour and fitness consultation are 100% complimentary. We believe in complete transparency and an ego-free, zero-pressure atmosphere.",
    },
    {
      q: "Can I do a trial workout during my first visit?",
      a: "Yes! If you bring clean indoor athletic shoes and workout clothes, our floor coaches will gladly set you up for a trial session to test our biomechanical machines, free weights, and cardio deck.",
    },
    {
      q: "Are female personal trainers and comfortable facilities available for women?",
      a: "Yes. We have certified female trainers on staff (including Coach Priya Trivedi), private women's changing suites with digital lockers, and a respectful, welcoming training culture across all hours.",
    },
  ];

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
              Plan Your Visit
            </span>
            <h1 className="font-black text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.06] text-white">
              Visit the Club. Experience the difference.
            </h1>
            <p className="mt-4 text-sm sm:text-lg font-medium text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
              Explore our 5,000 sq. ft facility, test our commercial biomechanical equipment, and meet our certified floor coaches.
            </p>

            <div className="mt-7 flex flex-wrap justify-center items-center gap-3">
              <WhatsAppButton
                type="freeVisit"
                variant="primary"
                size="md"
                className="h-[44px] px-6 rounded-full text-sm font-semibold"
              >
                Book a Complimentary Tour
              </WhatsAppButton>
              <a
                href={gymData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 h-[44px] rounded-full bg-white/5 border border-white/15 hover:border-white/40 text-sm font-medium text-white transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7A00]" />
              </a>
            </div>
          </div>
        </section>

        {/* Essential Info Grid */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Address Card */}
              <div className="bg-[#111111] p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#2F80FF] mb-4">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#A1A1AA] block mb-1">
                    Address
                  </span>
                  <h2 className="text-sm font-semibold text-white leading-snug">
                    {gymData.address.line1}
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    {gymData.address.line2}, {gymData.address.city} {gymData.address.pincode}
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-3 pt-3 border-t border-white/10">
                    <strong className="text-white font-medium">Landmark:</strong>{" "}
                    {gymData.address.landmark}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <a
                    href={gymData.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#FF7A00] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    Get directions <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Operating Hours Card */}
              <div className="bg-[#111111] p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#2F80FF] mb-4">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#A1A1AA] block mb-1">
                    Operating Hours
                  </span>
                  <h2 className="text-sm font-semibold text-white leading-snug">
                    Mon – Sat: 5:00 AM – 9:00 AM &amp; 5:00 PM – 9:00 PM
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    Morning &amp; evening coached sessions.
                  </p>
                  <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#A1A1AA]">Sunday:</span>
                      <span className="font-medium text-white">Closed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A1A1AA]">Trainers:</span>
                      <span className="font-medium text-[#FF7A00]">All Active Hours</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="text-xs text-[#A1A1AA]">
                    {gymData.operatingHours.specialNote}
                  </p>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-[#111111] p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#2F80FF] mb-4">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#A1A1AA] block mb-1">
                    Contact &amp; Concierge
                  </span>
                  <h2 className="text-sm font-semibold text-white leading-snug">
                    {gymData.displayPhone}
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    {gymData.email}
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-3 pt-3 border-t border-white/10">
                    Direct WhatsApp response for quick answers, timings, and membership details.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <WhatsAppButton
                    type="general"
                    variant="link"
                    showArrow
                    className="text-xs font-medium text-[#2F80FF] hover:text-white"
                  >
                    Chat on WhatsApp
                  </WhatsAppButton>
                </div>
              </div>

              {/* Parking & Accessibility Card */}
              <div className="bg-[#111111] p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#2F80FF] mb-4">
                    <Car className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#A1A1AA] block mb-1">
                    Parking &amp; Access
                  </span>
                  <h2 className="text-sm font-semibold text-white leading-snug">
                    Dedicated Covered Parking
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    {gymData.parking}
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-3 pt-3 border-t border-white/10">
                    Elevator and wide stair access directly to Floors 2 &amp; 3.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <span className="text-xs font-medium text-white inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2F80FF]" />
                    CCTV monitored parking
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Location Map Section */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-3">
                Location Map
              </span>
              <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.04em] leading-[1.12] text-white">
                Centrally located in Kapadvanj.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
                Located at AK Plaza on Kapadvanj – Modasa Road, Dholi Kui.
              </p>
            </div>

            <div className="bg-[#111111] rounded-2xl overflow-hidden border border-white/10">
              <div className="p-4 sm:px-6 bg-[#111111] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF7A00] animate-pulse" />
                  <span className="text-xs sm:text-sm font-medium text-white">
                    AK Plaza, Dholi Kui, Kapadvanj
                  </span>
                </div>
                <a
                  href={gymData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1C1E] border border-white/15 hover:border-white/40 text-xs font-medium text-white transition-colors"
                >
                  <span>Open Full Screen Navigation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                </a>
              </div>

              {/* Map Iframe */}
              <div className="relative w-full h-[360px] sm:h-[460px] bg-black">
                <iframe
                  title="LE ZARA FITNESS Location Map in Kapadvanj"
                  src={gymData.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* First Visit Checklist & What to Expect */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: What to Bring */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-2">
                    Preparation
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
                    What to bring for your visit.
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#FF7A00] shrink-0 font-semibold text-xs">
                      1
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Clean Indoor Athletic Shoes
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                        Outdoor road shoes are swapped at our entrance shoe lounge to keep our sprint turf and lifting platforms clean.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#FF7A00] shrink-0 font-semibold text-xs">
                      2
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Comfortable Workout Apparel
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                        Breathable gym attire that allows full range of motion for testing machines or agility drills.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#1C1C1E] border border-white/10 flex items-center justify-center text-[#FF7A00] shrink-0 font-semibold text-xs">
                      3
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Personal Water Bottle &amp; Sweat Towel
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                        Chilled and ambient RO water refilling stations are on both floors; towels are also available on request.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: What to Expect */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-2">
                    The Experience
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
                    What happens during your tour.
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#2F80FF]/15 flex items-center justify-center text-[#2F80FF] shrink-0 font-semibold text-xs">
                      ✓
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        15-Minute Facility Walkthrough
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                        Explore the biomechanical strength zone, Olympic racks, sprint turf, and steam amenities with a coach.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#2F80FF]/15 flex items-center justify-center text-[#2F80FF] shrink-0 font-semibold text-xs">
                      ✓
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Complimentary Movement Screen
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                        Optionally assess your shoulder mobility, squat mechanics, and posture in our private coaching studio.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#2F80FF]/15 flex items-center justify-center text-[#2F80FF] shrink-0 font-semibold text-xs">
                      ✓
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Zero Pushy Sales Tactics
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                        We review published membership rates openly—no hidden fees, high-pressure deadlines, or aggressive follow-ups.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visit FAQs */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75 mb-3">
                Frequently Asked
              </span>
              <h2 className="text-2xl sm:text-[42px] font-semibold tracking-[-0.04em] text-white">
                Questions about visiting.
              </h2>
            </div>

            <div className="space-y-3">
              {visitFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-[#111111] p-5 rounded-xl border border-white/10"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-white flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#2F80FF] shrink-0" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed pl-6">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="py-12 sm:py-16 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 sm:p-10 text-center space-y-5">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] text-white/75">
                Complimentary Walkthrough
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.04em] text-white leading-tight">
                Ready to see the space in person?
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto">
                Message us on WhatsApp to schedule your tour today. We will have a certified coach ready to greet you.
              </p>

              <div className="pt-1 flex flex-wrap justify-center items-center gap-3">
                <WhatsAppButton
                  type="freeVisit"
                  variant="primary"
                  size="md"
                  className="h-[44px] px-6 rounded-full text-sm font-semibold"
                >
                  Schedule Your Free Visit
                </WhatsAppButton>
                <Link
                  href="/#membership"
                  className="inline-flex items-center justify-center px-5 h-[44px] rounded-full bg-white/5 border border-white/15 hover:border-white/40 text-sm font-medium text-white transition-colors"
                >
                  View Membership Pricing
                </Link>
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
