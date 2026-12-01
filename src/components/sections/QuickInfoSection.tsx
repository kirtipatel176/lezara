import React from "react";
import { MapPin, Clock, Phone, Dumbbell, Tag } from "lucide-react";
import { businessData } from "@/data/business";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function QuickInfoSection() {
  return (
    <section className="bg-white border-b border-[#E5E7EB] py-6 sm:py-8 text-[#1D1D1F] relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Desktop Strip & Mobile Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 items-center">
          {/* 1. Location */}
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] block">
                Gym Location
              </span>
              <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5">
                Kapadvanj, Gujarat
              </p>
              <p className="text-xs text-[#86868B] leading-tight mt-0.5">
                Station Rd, Opp. Civic Center
              </p>
            </div>
          </div>

          {/* 2. Opening Hours */}
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] block">
                Opening Hours
              </span>
              <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5">
                Mon–Sat: 6 AM – 10 PM
              </p>
              <p className="text-xs text-[#86868B] leading-tight mt-0.5">
                Sun: 7 AM – 1 PM (Recovery)
              </p>
            </div>
          </div>

          {/* 3. Contact Number */}
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] block">
                Official Contact
              </span>
              <a
                href={`tel:${businessData.phone}`}
                className="text-sm font-semibold text-[#1D1D1F] hover:text-[#0071E3] mt-0.5 block transition-colors"
              >
                {businessData.displayPhone}
              </a>
              <p className="text-xs text-[#86868B] leading-tight mt-0.5">
                Front Desk & WhatsApp
              </p>
            </div>
          </div>

          {/* 4. Training Services */}
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] block">
                Services Available
              </span>
              <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5">
                Strength, Cardio & Turf
              </p>
              <p className="text-xs text-[#86868B] leading-tight mt-0.5">
                + Optional 1-on-1 Coaching
              </p>
            </div>
          </div>

          {/* 5. Membership Enquiry CTA */}
          <div className="flex flex-col justify-center sm:col-span-2 lg:col-span-1 pt-2 sm:pt-0">
            <WhatsAppButton
              type="membership"
              variant="primary"
              size="sm"
              className="w-full justify-center text-xs font-semibold py-2.5"
            >
              <Tag className="w-3.5 h-3.5 mr-1" />
              <span>Membership Enquiry</span>
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
