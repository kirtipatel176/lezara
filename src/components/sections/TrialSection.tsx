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
      className="scroll-mt-16 py-12 sm:py-16 bg-[#121014] text-[#ECEBEE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Location & Hours */}
          <div data-trial-reveal className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#8E8D93] block mb-1">
                06 · Visit Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-light tracking-[0.03em] leading-tight text-[#ECEBEE]">
                Book a Free Visit
              </h2>
              <p className="mt-2 text-sm font-light text-[#8E8D93] leading-relaxed max-w-md">
                Tour the 5,000 sq. ft floor, meet our coaches, and try the equipment before choosing a plan.
              </p>
            </div>

            <div className="pt-4 border-t border-[#1F1B24] space-y-1.5 text-xs font-light text-[#8E8D93]">
              <p className="font-normal text-[#ECEBEE]">{siteConfig.address.line1}</p>
              <p>{siteConfig.address.line2}, {siteConfig.address.city} {siteConfig.address.pincode}</p>
              <p className="pt-1.5 font-normal text-[#ECEBEE]">{siteConfig.operatingHours.summary}</p>
              <p>WhatsApp / Phone: {siteConfig.displayPhone}</p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#8B5CF6] font-normal hover:text-[#ECEBEE] pt-1.5 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Clean Minimal Form */}
          <div data-trial-reveal className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-lg bg-[#09080A] border border-[#374151] p-6 space-y-3">
                <CheckCircle2 className="w-6 h-6 text-[#8B5CF6]" />
                <h3 className="text-lg font-light tracking-[0.02em] text-[#ECEBEE]">
                  Visit Request Sent to WhatsApp
                </h3>
                <p className="text-xs font-light text-[#8E8D93]">
                  Thank you, {name}. Our desk will confirm your {time} visit shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-normal text-[#8B5CF6] hover:text-[#ECEBEE] transition-colors cursor-pointer"
                >
                  Book another slot
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#09080A] border border-[#374151] rounded-lg p-5 sm:p-6"
              >
                <div>
                  <label htmlFor="trial-name" className="text-xs font-normal tracking-[0.04em] text-[#8E8D93] block mb-2">
                    Full Name *
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-none border border-[#1F1B24] bg-[#09080A] px-5 py-3 text-sm font-light text-[#ECEBEE] placeholder:text-[#6B696E] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>

                <div>
                  <label htmlFor="trial-phone" className="text-xs font-normal tracking-[0.04em] text-[#8E8D93] block mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98250 00000"
                    className="w-full rounded-none border border-[#1F1B24] bg-[#09080A] px-5 py-3 text-sm font-light text-[#ECEBEE] placeholder:text-[#6B696E] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>

                <div>
                  <label htmlFor="trial-goal" className="text-xs font-normal tracking-[0.04em] text-[#8E8D93] block mb-2">
                    Fitness Goal
                  </label>
                  <select
                    id="trial-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full rounded-none border border-[#1F1B24] bg-[#09080A] px-5 py-3 text-sm font-light text-[#ECEBEE] focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option value="Build Muscle">Build Muscle</option>
                    <option value="Lose Weight">Lose Weight</option>
                    <option value="Gain Strength">Gain Strength</option>
                    <option value="Stay Fit">Stay Fit</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="trial-date" className="text-xs font-normal tracking-[0.04em] text-[#8E8D93] block mb-2">
                    Preferred Date
                  </label>
                  <input
                    id="trial-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-none border border-[#1F1B24] bg-[#09080A] px-5 py-3 text-sm font-light text-[#ECEBEE] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="trial-time" className="text-xs font-normal tracking-[0.04em] text-[#8E8D93] block mb-2">
                    Preferred Time
                  </label>
                  <select
                    id="trial-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-none border border-[#1F1B24] bg-[#09080A] px-5 py-3 text-sm font-light text-[#ECEBEE] focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option value="Morning (6:00 AM – 10:00 AM)">Morning (6:00 AM – 10:00 AM)</option>
                    <option value="Midday (10:00 AM – 4:00 PM)">Midday (10:00 AM – 4:00 PM)</option>
                    <option value="Evening (4:00 PM – 10:00 PM)">Evening (4:00 PM – 10:00 PM)</option>
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 h-[51px] rounded-none bg-[#8B5CF6] text-[#09080A] hover:bg-[#9D74F7] text-[14px] font-normal transition-colors cursor-pointer"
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
