import React from "react";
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
      <main className="flex-1 pt-24 bg-white text-[#1D1D1F]">
        {/* Page Hero Header */}
        <section className="py-16 sm:py-24 bg-[#F5F5F7] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
              Plan Your Visit
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#1D1D1F] leading-[1.05]">
              Visit the Club. <br />
              Experience the difference.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#1D1D1F]/70 font-normal leading-relaxed">
              We welcome prospective members to explore our 5,000 sq. ft facility, test our
              commercial biomechanical equipment, and meet our certified floor coaches.
            </p>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
              <WhatsAppButton type="freeVisit" variant="primary" size="md">
                Book a Complimentary Tour
              </WhatsAppButton>
              <a
                href={gymData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-secondary inline-flex items-center gap-2"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4 text-[#86868B]" />
              </a>
            </div>
          </div>
        </section>

        {/* Essential Info Grid */}
        <section className="py-20 sm:py-28 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Address Card */}
              <div className="bg-[#F5F5F7] p-8 rounded-3xl border border-[#E5E7EB] flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#0071E3] mb-6 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#86868B] block mb-2">
                    Address
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#1D1D1F] leading-snug">
                    {gymData.address.line1}
                  </h2>
                  <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                    {gymData.address.line2}
                  </p>
                  <p className="text-sm text-[#1D1D1F]/70 font-normal">
                    {gymData.address.city}, {gymData.address.state} {gymData.address.pincode}
                  </p>
                  <p className="text-xs text-[#86868B] mt-4 pt-4 border-t border-[#E5E7EB]">
                    <strong className="text-[#1D1D1F] font-medium">Landmark:</strong>{" "}
                    {gymData.address.landmark}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                  <a
                    href={gymData.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#0071E3] hover:underline inline-flex items-center gap-1"
                  >
                    Get directions <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Operating Hours Card */}
              <div className="bg-[#F5F5F7] p-8 rounded-3xl border border-[#E5E7EB] flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#0071E3] mb-6 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#86868B] block mb-2">
                    Operating Hours
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#1D1D1F] leading-snug">
                    Mon – Sat: 6:00 AM – 10:00 PM
                  </h2>
                  <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                    Continuous 16-hour open floor access.
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#86868B]">Sunday:</span>
                      <span className="font-semibold text-[#1D1D1F]">7:00 AM – 1:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#86868B]">Floor Trainers:</span>
                      <span className="font-semibold text-[#0071E3]">All Active Hours</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                  <p className="text-xs text-[#86868B]">
                    {gymData.operatingHours.specialNote}
                  </p>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-[#F5F5F7] p-8 rounded-3xl border border-[#E5E7EB] flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#0071E3] mb-6 shadow-sm">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#86868B] block mb-2">
                    Contact & Concierge
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#1D1D1F] leading-snug">
                    {gymData.displayPhone}
                  </h2>
                  <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                    {gymData.email}
                  </p>
                  <p className="text-xs text-[#86868B] mt-4 pt-4 border-t border-[#E5E7EB]">
                    Direct WhatsApp response for quick answers, timings, and membership details.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                  <WhatsAppButton
                    type="general"
                    variant="link"
                    showArrow
                    className="text-xs font-semibold"
                  >
                    Chat on WhatsApp
                  </WhatsAppButton>
                </div>
              </div>

              {/* Parking & Accessibility Card */}
              <div className="bg-[#F5F5F7] p-8 rounded-3xl border border-[#E5E7EB] flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#0071E3] mb-6 shadow-sm">
                    <Car className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#86868B] block mb-2">
                    Parking & Access
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#1D1D1F] leading-snug">
                    Dedicated Covered Parking
                  </h2>
                  <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                    {gymData.parking}
                  </p>
                  <p className="text-xs text-[#86868B] mt-4 pt-4 border-t border-[#E5E7EB]">
                    High-speed elevator and wide stair access directly to Floors 2 & 3.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                  <span className="text-xs font-medium text-[#1D1D1F] inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0071E3]" />
                    CCTV monitored parking
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Location Map Section */}
        <section className="py-20 sm:py-28 border-b border-[#E5E7EB] bg-[#F5F5F7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Location Map
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
                Centrally located in Kapadvanj.
              </h2>
              <p className="mt-3 text-base text-[#1D1D1F]/70 font-normal">
                Easily accessible from all residential neighborhoods, Station Road, and Town Hall Circle.
              </p>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-sm">
              <div className="p-4 sm:p-6 bg-white border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#0071E3] animate-pulse" />
                  <span className="text-sm font-semibold text-[#1D1D1F]">
                    Nexus Elite Complex, Floors 2 & 3
                  </span>
                </div>
                <a
                  href={gymData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-btn-secondary !py-2 !px-4 !text-xs inline-flex items-center gap-1.5"
                >
                  <span>Open Full Screen Navigation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868B]" />
                </a>
              </div>

              {/* Map Iframe */}
              <div className="relative w-full h-[450px] sm:h-[550px] bg-[#E5E7EB]">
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
        <section className="py-20 sm:py-28 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: What to Bring */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                    Preparation
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
                    What to bring for your visit.
                  </h2>
                  <p className="mt-3 text-base text-[#1D1D1F]/70 font-normal">
                    We maintain strict hygiene and equipment care standards to guarantee a world-class training environment.
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB] flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#0071E3] shrink-0 font-bold text-sm shadow-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                        Clean Indoor Athletic Shoes
                      </h3>
                      <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                        To preserve our specialized sprint turf and Olympic lifting platforms, outdoor road shoes must be swapped at our entrance shoe lounge.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB] flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#0071E3] shrink-0 font-bold text-sm shadow-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                        Comfortable Workout Apparel
                      </h3>
                      <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                        Wear breathable gym attire that permits full hip and shoulder range of motion for testing machines or doing agility drills.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#E5E7EB] flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#0071E3] shrink-0 font-bold text-sm shadow-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                        Personal Water Bottle & Sweat Towel
                      </h3>
                      <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                        Chilled and ambient multistage RO water refilling stations are situated on both floors. Towels can also be provided upon request.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: What to Expect */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                    The Experience
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
                    What happens during your tour.
                  </h2>
                  <p className="mt-3 text-base text-[#1D1D1F]/70 font-normal">
                    We value your time. Your visit is tailored to your fitness background and goals.
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-[#0071E3]/10 flex items-center justify-center text-[#0071E3] shrink-0 font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                        15-Minute Facility Walkthrough
                      </h3>
                      <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                        Explore the biomechanical strength zone, Olympic racks, sprint turf, and luxury locker/steam amenities with a coach.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-[#0071E3]/10 flex items-center justify-center text-[#0071E3] shrink-0 font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                        Complimentary Movement Screen
                      </h3>
                      <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                        Optionally assess your shoulder mobility, squat mechanics, and posture in our private personal training suite.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-[#0071E3]/10 flex items-center justify-center text-[#0071E3] shrink-0 font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                        Zero Pushy Sales Tactics
                      </h3>
                      <p className="text-sm text-[#1D1D1F]/70 mt-1 font-normal">
                        We review our published membership rates openly. You will never encounter hidden fees, high-pressure deadlines, or aggressive follow-ups.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visit FAQs */}
        <section className="py-20 sm:py-28 border-b border-[#E5E7EB] bg-[#F5F5F7]">
          <div className="max-w-4xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-2">
                Frequently Asked
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1D1F]">
                Questions about visiting.
              </h2>
            </div>

            <div className="space-y-4">
              {visitFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white p-6 sm:p-7 rounded-2xl border border-[#E5E7EB] shadow-sm"
                >
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#1D1D1F] flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#0071E3] shrink-0" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="mt-3 text-sm text-[#1D1D1F]/75 font-normal leading-relaxed pl-7">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="py-20 sm:py-28 bg-[#1D1D1F] text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] block mb-3">
              Complimentary Walkthrough
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Ready to see the space in person?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 font-normal leading-relaxed max-w-xl mx-auto">
              Message us on WhatsApp to schedule your tour today. We will have a certified coach ready to greet you.
            </p>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
              <WhatsAppButton type="freeVisit" variant="primary" size="md">
                Schedule Your Free Visit via WhatsApp
              </WhatsAppButton>
              <Link
                href="/#membership"
                className="apple-btn-secondary !text-white !border-white/40 hover:!bg-white hover:!text-[#1D1D1F]"
              >
                View Membership Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
