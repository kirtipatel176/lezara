"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function TrialSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Build Muscle");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("Morning (6:00 AM – 10:00 AM)");
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-trial-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const message = encodeURIComponent(
      `Hello ${siteConfig.name}, I would like to book a Free Visit.\nName: ${name}\nPhone: ${phone}\nGoal: ${goal}\nDate: ${date || "Flexible"}\nTime: ${time}`
    );
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="trial"
      className="scroll-mt-20 py-12 sm:py-16 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Location & Hours */}
          <div data-trial-reveal className="lg:col-span-5 space-y-4">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1E] border border-white/10 text-[11px] font-normal text-white/75 mb-3">
                06 · Book a Visit
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.04em] leading-tight text-white">
                Experience the floor in person.
              </h2>
              <p className="mt-2.5 text-sm font-normal text-[#A1A1AA] leading-relaxed max-w-md">
                Tour the 5,000 sq. ft space, meet our coaches, and try the equipment before choosing a plan.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs font-normal text-[#A1A1AA]">
              <p className="font-medium text-white">{siteConfig.address.line1}</p>
              <p>{siteConfig.address.line2}, {siteConfig.address.city} {siteConfig.address.pincode}</p>
              <p className="pt-1.5 font-medium text-white">{siteConfig.operatingHours.summary}</p>
              <p>WhatsApp / Phone: {siteConfig.displayPhone}</p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FF7A00] font-medium hover:text-white pt-1.5 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Clean Minimal Form */}
          <div data-trial-reveal className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl bg-black border border-white/15 p-6 space-y-3">
                <CheckCircle2 className="w-6 h-6 text-[#2F80FF]" />
                <h3 className="text-lg font-semibold text-white">
                  Visit Request Sent to WhatsApp
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  Thank you, {name}. Our desk will confirm your {time} visit shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-medium text-[#2F80FF] hover:text-white transition-colors cursor-pointer"
                >
                  Book another slot
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-black border border-white/10 rounded-xl p-4 sm:p-6"
              >
                <div>
                  <label htmlFor="trial-name" className="text-xs font-medium text-[#A1A1AA] block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#2F80FF]"
                  />
                </div>

                <div>
                  <label htmlFor="trial-phone" className="text-xs font-medium text-[#A1A1AA] block mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98250 00000"
                    className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#2F80FF]"
                  />
                </div>

                <div>
                  <label htmlFor="trial-goal" className="text-xs font-medium text-[#A1A1AA] block mb-1.5">
                    Fitness Goal
                  </label>
                  <select
                    id="trial-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#2F80FF]"
                  >
                    <option value="Build Muscle">Build Muscle</option>
                    <option value="Lose Weight">Lose Weight</option>
                    <option value="Gain Strength">Gain Strength</option>
                    <option value="Stay Fit">Stay Fit</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="trial-date" className="text-xs font-medium text-[#A1A1AA] block mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="trial-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#2F80FF]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="trial-time" className="text-xs font-medium text-[#A1A1AA] block mb-1.5">
                    Preferred Time
                  </label>
                  <select
                    id="trial-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#2F80FF]"
                  >
                    <option value="Morning (6:00 AM – 10:00 AM)">Morning (6:00 AM – 10:00 AM)</option>
                    <option value="Midday (10:00 AM – 4:00 PM)">Midday (10:00 AM – 4:00 PM)</option>
                    <option value="Evening (4:00 PM – 10:00 PM)">Evening (4:00 PM – 10:00 PM)</option>
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 h-[42px] rounded-xl bg-white text-black hover:bg-white/90 text-sm font-semibold tracking-[-0.01em] transition-colors cursor-pointer"
                  >
                    <span>Book a Trial on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
