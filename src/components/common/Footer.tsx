import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/common/BrandLogo";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function Footer() {
  return (
    <footer className="relative bg-black text-white border-t border-white/10 pt-14 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8">
        {/* 4-Column Screen Movie Style Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12">
          {/* Col 1: Brand + CTA + Copyright */}
          <div className="col-span-2 md:col-span-5 space-y-4">
            <Link href="/" className="inline-block" aria-label="LE ZARA FITNESS Home">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="text-xs text-[#A1A1AA] max-w-xs leading-relaxed">
              Train with commercial equipment and certified floor coaches in Kapadvanj.
            </p>
            <div>
              <WhatsAppButton
                type="freeVisit"
                variant="primary"
                size="sm"
                className="h-[38px] rounded-xl px-5 text-xs font-semibold"
              >
                Book a Free Visit
              </WhatsAppButton>
            </div>
            <p className="text-[11px] text-white/45 pt-1">
              © 2026 {siteConfig.legalName} · All rights reserved
            </p>
          </div>

          {/* Col 2: Explore */}
          <div className="col-span-1 md:col-span-2 space-y-2.5 text-xs">
            <span className="font-semibold text-white block">Explore</span>
            <ul className="space-y-2 text-[#A1A1AA]">
              <li><Link href="#facilities" className="hover:text-white transition-colors">Facilities</Link></li>
              <li><Link href="#membership" className="hover:text-white transition-colors">Plans</Link></li>
              <li><Link href="#transformations" className="hover:text-white transition-colors">Outcomes</Link></li>
              <li><Link href="#trainers" className="hover:text-white transition-colors">Trainers</Link></li>
              <li><Link href="#rules" className="hover:text-white transition-colors">Rules</Link></li>
              <li><Link href="#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Col 3: Club Pages */}
          <div className="col-span-1 md:col-span-2 space-y-2.5 text-xs">
            <span className="font-semibold text-white block">Club</span>
            <ul className="space-y-2 text-[#A1A1AA]">
              <li><Link href="/club" className="hover:text-white transition-colors">Club Specs</Link></li>
              <li><Link href="/results" className="hover:text-white transition-colors">Member Stories</Link></li>
              <li><Link href="/visit" className="hover:text-white transition-colors">Visit Guide</Link></li>
              <li>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Hours & Contact */}
          <div className="col-span-2 md:col-span-3 space-y-2 text-xs text-[#A1A1AA]">
            <span className="font-semibold text-white block">Hours &amp; Location</span>
            <p>{siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}</p>
            <p>Mon – Sat: 5:00 AM – 9:00 AM, 5:00 PM – 9:00 PM</p>
            <p>Sun: Closed</p>
            <p className="text-white/80 pt-1">{siteConfig.displayPhone}</p>
          </div>
        </div>
      </div>

      {/* Screen Movie Signature: Giant Watermark + Generated Blue/Orange Horizon */}
      <div className="relative pt-10 sm:pt-14 pb-6 sm:pb-10 select-none pointer-events-none overflow-hidden">
        <div
          className="relative z-10 text-center font-black tracking-[-0.04em] leading-[0.85] text-[13vw] sm:text-[11vw] text-white/[0.08] whitespace-nowrap"
          aria-hidden="true"
        >
          LE ZARA FITNESS
        </div>

        <div className="absolute inset-x-0 bottom-0 h-36 sm:h-52 z-20 mix-blend-screen opacity-95">
          <Image
            src="/images/footer/footer-horizon.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent" />
        </div>
      </div>
    </footer>
  );
}
