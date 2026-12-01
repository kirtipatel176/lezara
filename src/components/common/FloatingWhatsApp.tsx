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
        <div className="mb-3 w-80 bg-[#111111] text-white p-5 rounded-xl border border-white/15 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-start justify-between pb-3 border-b border-white/10">
            <div>
              <span className="text-sm font-semibold tracking-[-0.01em] text-white block">
                Le Zara Fitness Desk
              </span>
              <span className="text-xs text-[#A1A1AA] block mt-0.5">
                Kapadvanj · Typically replies fast
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#A1A1AA] hover:text-white p-1 rounded-full cursor-pointer"
              aria-label="Close concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="py-3 text-xs text-[#A1A1AA] font-normal leading-relaxed">
            Welcome to Le Zara Fitness Kapadvanj. How can we help you today?
          </p>

          <div className="space-y-2 pt-1">
            <a
              href={getWhatsAppUrl("freeVisit")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 bg-black hover:bg-white/5 border border-white/10 hover:border-white/25 text-xs font-medium text-white rounded-lg transition-colors"
            >
              <span>Book Free Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
            </a>
            <a
              href={getWhatsAppUrl("membership")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 bg-black hover:bg-white/5 border border-white/10 hover:border-white/25 text-xs font-medium text-white rounded-lg transition-colors"
            >
              <span>Membership Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
            </a>
            <a
              href={getWhatsAppUrl("location")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 bg-black hover:bg-white/5 border border-white/10 hover:border-white/25 text-xs font-medium text-white rounded-lg transition-colors"
            >
              <span>Location & Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Pill Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 bg-[#141414]/90 backdrop-blur-md hover:bg-[#1F1F1F] text-white px-4 h-[40px] sm:h-[44px] rounded-full border border-white/15 hover:border-white/30 transition-colors duration-200 cursor-pointer select-none"
        aria-label="Open WhatsApp concierge"
      >
        <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
        <span className="text-xs font-medium">
          WhatsApp Desk
        </span>
      </button>
    </div>
  );
}
