import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#09080A] text-[#ECEBEE] border-t border-[#1F1B24] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1F1B24]">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block" aria-label="LE ZARA FITNESS Home">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="text-sm font-light text-[#8E8D93] max-w-sm leading-relaxed">
              5,000 sq. ft training club at Nexus Elite Complex, Kapadvanj. Commercial equipment, certified coaching, and daily hygiene standards.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <span className="text-xs font-normal uppercase tracking-[0.12em] text-[#8E8D93] block">Quick Links</span>
            <ul className="space-y-2 text-[#8E8D93] font-light">
              <li><Link href="#facilities" className="hover:text-[#ECEBEE] transition-colors">Facilities</Link></li>
              <li><Link href="#membership" className="hover:text-[#ECEBEE] transition-colors">Membership Plans</Link></li>
              <li><Link href="#transformations" className="hover:text-[#ECEBEE] transition-colors">Transformations</Link></li>
              <li><Link href="#trainers" className="hover:text-[#ECEBEE] transition-colors">Floor Trainers</Link></li>
              <li><Link href="#rules" className="hover:text-[#ECEBEE] transition-colors">Rules &amp; Requirements</Link></li>
              <li><Link href="#trial" className="hover:text-[#ECEBEE] transition-colors">Book a Visit</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm font-light text-[#8E8D93]">
            <span className="text-xs font-normal uppercase tracking-[0.12em] text-[#8E8D93] block">Club Hours &amp; Location</span>
            <p>{siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}</p>
            <p>{siteConfig.operatingHours.summary}</p>
            <p>Phone: {siteConfig.displayPhone}</p>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#8B5CF6] hover:text-[#ECEBEE] font-normal pt-1 transition-colors"
            >
              <span>Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B696E]">
          <span>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/club" className="hover:text-[#ECEBEE] transition-colors">Full Club Specs</Link>
            <Link href="/results" className="hover:text-[#ECEBEE] transition-colors">Member Stories</Link>
            <Link href="/visit" className="hover:text-[#ECEBEE] transition-colors">Visit Guide</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
