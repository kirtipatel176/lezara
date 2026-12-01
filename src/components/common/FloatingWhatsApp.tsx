"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!scrolled) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Popover Mini Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-[#121014] text-[#ECEBEE] p-5 rounded-lg border border-[#374151] animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-start justify-between pb-3 border-b border-[#1F1B24]">
            <div>
              <span className="text-base font-light tracking-[0.04em] text-[#ECEBEE] block">
                Le Zara Fitness Desk
              </span>
              <span className="text-xs text-[#8E8D93] block mt-0.5">
                Kapadvanj · Typically replies fast
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#8E8D93] hover:text-[#ECEBEE] p-1 rounded-none cursor-pointer"
              aria-label="Close concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="py-3 text-xs text-[#8E8D93] font-light leading-relaxed">
            Welcome to Le Zara Fitness Kapadvanj. How can we help you today?
          </p>

          <div className="space-y-2 pt-1">
            <a
              href={getWhatsAppUrl("freeVisit")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 bg-[#09080A] hover:bg-[#1F1B24] border border-[#1F1B24] hover:border-[#374151] text-xs font-normal text-[#ECEBEE] rounded-none transition-colors"
            >
              <span>Book Free Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5CF6]" />
            </a>
            <a
              href={getWhatsAppUrl("membership")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 bg-[#09080A] hover:bg-[#1F1B24] border border-[#1F1B24] hover:border-[#374151] text-xs font-normal text-[#ECEBEE] rounded-none transition-colors"
            >
              <span>Membership Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5CF6]" />
            </a>
            <a
              href={getWhatsAppUrl("location")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 bg-[#09080A] hover:bg-[#1F1B24] border border-[#1F1B24] hover:border-[#374151] text-xs font-normal text-[#ECEBEE] rounded-none transition-colors"
            >
              <span>Location & Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5CF6]" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Square Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 bg-[#121014] hover:bg-[#1F1B24] text-[#ECEBEE] px-4 sm:px-5 h-[44px] sm:h-[51px] rounded-none border border-[#374151] hover:border-[#8B5CF6] transition-colors duration-200 cursor-pointer select-none"
        aria-label="Open WhatsApp concierge"
      >
        <span className="w-2 h-2 bg-[#8B5CF6]" />
        <span className="text-xs font-normal tracking-[0.04em]">
          WhatsApp Desk
        </span>
      </button>
    </div>
  );
}
