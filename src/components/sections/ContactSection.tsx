import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 sm:scroll-mt-20 py-12 sm:py-20 bg-white text-[#111111] border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 pb-6 sm:pb-8 border-b border-black/10">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B59461] block mb-1.5 sm:mb-2">
              05 — Visit &amp; Connect
            </span>
            <h2 className="font-display text-2xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Visit the Club.
            </h2>
          </div>

          <Link
            href="/visit"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#B59461] transition-colors shrink-0"
          >
            <span>First-Visit &amp; Parking Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Clean Split: Info + Map */}
        <div className="mt-6 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="bg-[#F6F4F0] rounded-2xl p-6 border border-black/10 space-y-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B59461] block mb-1">
                  Location
                </span>
                <p className="font-display text-base font-bold text-[#111111]">
                  {siteConfig.address.line1}
                </p>
                <p className="text-xs text-[#6B6B6B] mt-0.5">
                  {siteConfig.address.line2}, {siteConfig.address.city} {siteConfig.address.pincode}
                </p>
              </div>

              <div className="pt-4 border-t border-black/10">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B59461] block mb-1.5">
                  Hours
                </span>
                <div className="flex justify-between text-xs py-0.5">
                  <span className="text-[#6B6B6B]">Mon – Sat</span>
                  <span className="font-semibold text-[#111111]">6:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between text-xs py-0.5">
                  <span className="text-[#6B6B6B]">Sunday</span>
                  <span className="font-semibold text-[#111111]">7:00 AM – 1:00 PM</span>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B59461] block mb-1">
                  WhatsApp Concierge
                </span>
                <p className="font-display text-xl font-bold text-[#111111]">
                  {siteConfig.displayPhone}
                </p>
                <div className="mt-4">
                  <WhatsAppButton
                    type="freeVisit"
                    variant="primary"
                    size="md"
                    className="w-full !bg-[#111111] !text-white hover:!bg-[#2a2a2a] !rounded-full text-xs font-semibold"
                  >
                    Book a Free Club Visit
                  </WhatsAppButton>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F6F4F0] rounded-2xl overflow-hidden border border-black/10 min-h-[340px] flex flex-col">
            <div className="px-5 py-3.5 bg-[#F6F4F0] border-b border-black/10 flex items-center justify-between text-xs font-medium text-[#111111]">
              <span>Station Road, Kapadvanj</span>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#111111] hover:text-[#B59461] font-semibold inline-flex items-center gap-1"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="relative flex-1 w-full min-h-[300px]">
              <iframe
                title="Le Zara Fitness Location Map"
                src={siteConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[25%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
