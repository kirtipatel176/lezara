"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { mainNavLinks } from "@/data/gym";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { BrandLogo } from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────

interface NavLink {
  label: string;
  href: string;
  sectionId?: string;
}

// ─── Smooth-scroll helper ────────────────────────────────────────────────────

function scrollToSection(sectionId: string, offset = 80) {
  const el = document.getElementById(sectionId);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
  return true;
}

// ─── Desktop nav link ────────────────────────────────────────────────────────

function DesktopLink({
  link,
  isActive,
  onClick,
}: {
  link: NavLink;
  isActive: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) => void;
}) {
  return (
    <Link
      href={link.href}
      onClick={(e) => onClick(e, link)}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "px-2.5 py-1 text-[12px] leading-[18px] transition-colors duration-150 outline-none whitespace-nowrap",
        "focus-visible:ring-1 focus-visible:ring-white/50 rounded-full",
        isActive
          ? "text-white font-semibold"
          : "text-[#A1A1AA] font-normal hover:text-white"
      )}
    >
      {link.label}
    </Link>
  );
}

// ─── Main Header ─────────────────────────────────────────────────────────────

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const pathname = usePathname();
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // ── Active section detection via IntersectionObserver ────────────────────

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = mainNavLinks
      .map((l) => l.sectionId)
      .filter(Boolean) as string[];

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [pathname]);

  // ── Mobile scroll-lock ────────────────────────────────────────────────────

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // ── Escape key closes mobile menu ─────────────────────────────────────────

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // ── Navigation handler ────────────────────────────────────────────────────

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) => {
      setMobileOpen(false);

      // Same-page hash scroll
      if (pathname === "/" && link.sectionId) {
        e.preventDefault();
        scrollToSection(link.sectionId);
        return;
      }

      // If navigating home with hash, let Next.js route then scroll
      if (link.href === "/" || !link.sectionId) return;

      e.preventDefault();
      router.push(link.href);
    },
    [pathname, router]
  );

  // ── Derived state ─────────────────────────────────────────────────────────

  const isHome = pathname === "/";

  const isLinkActive = (link: NavLink): boolean => {
    if (!isHome) return pathname === link.href;
    if (link.href === "/" && activeSection === "hero") return true;
    return link.sectionId ? activeSection === link.sectionId : false;
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <>
      <header
        className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 flex justify-center pointer-events-none"
        aria-label="Site navigation"
      >
        <div
          className={cn(
            "pointer-events-auto w-full max-w-3xl rounded-full px-3 sm:px-4 py-1.5",
            "bg-[rgba(20,20,20,0.88)] backdrop-blur-xl",
            "border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
            "transition-all duration-300"
          )}
        >
          <div className="flex items-center justify-between gap-3">
            {/* ── Brand Logo ──────────────────────────────────────────── */}
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, { label: "Home", href: "/", sectionId: "hero" })}
              className="flex items-center gap-2 shrink-0 outline-none focus-visible:ring-1 focus-visible:ring-white/50 pl-1"
              aria-label="LE ZARA FITNESS — Home"
            >
              <BrandLogo variant="light" size="sm" />
            </Link>

            {/* ── Desktop Navigation ───────────────────────────────────── */}
            <nav
              className="hidden lg:flex items-center gap-0.5"
              aria-label="Main navigation"
            >
              {mainNavLinks.map((link) => (
                <DesktopLink
                  key={link.href}
                  link={link}
                  isActive={isLinkActive(link)}
                  onClick={handleNavClick}
                />
              ))}
            </nav>

            {/* ── Desktop CTA ──────────────────────────────────────────── */}
            <div className="hidden lg:flex items-center shrink-0">
              <WhatsAppButton
                type="membership"
                variant="primary"
                size="sm"
                className="h-[34px] rounded-full px-4 text-[12px] font-semibold"
              >
                Join Now
              </WhatsAppButton>
            </div>

            {/* ── Mobile: Join CTA + Hamburger ────────────────────────── */}
            <div className="flex lg:hidden items-center gap-2">
              <WhatsAppButton
                type="membership"
                variant="primary"
                size="sm"
                className="h-[32px] rounded-full px-3 text-[11px] font-semibold"
              >
                Join Now
              </WhatsAppButton>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="flex items-center justify-center w-8 h-8 rounded-full text-white hover:bg-white/10 transition-colors duration-150 outline-none"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ──────────────────────────────────────────── */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm",
          "transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      {/* Panel */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed inset-x-0 top-0 z-[70] lg:hidden",
          "bg-[#111111] text-white border-b border-white/10",
          "flex flex-col",
          "transition-transform duration-300 ease-out",
          "will-change-transform",
          mobileOpen ? "translate-y-0" : "-translate-y-full"
        )}
        style={{ maxHeight: "100svh" }}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, { label: "Home", href: "/", sectionId: "hero" })}
            className="outline-none"
            aria-label="LE ZARA FITNESS — Home"
          >
            <BrandLogo variant="light" size="sm" />
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors duration-150 outline-none"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Nav links */}
        <nav
          className="flex-1 overflow-y-auto px-4 py-5"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-1" role="list">
            {mainNavLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between",
                      "px-4 py-3 rounded-lg",
                      "text-sm font-medium leading-none",
                      "transition-colors duration-150 outline-none",
                      active
                        ? "bg-white/10 text-white"
                        : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
                    )}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Panel footer — CTAs */}
        <div className="px-4 pb-8 pt-4 border-t border-white/10 space-y-2.5">
          <WhatsAppButton
            type="membership"
            variant="primary"
            size="md"
            className="w-full justify-center"
            onClick={() => setMobileOpen(false)}
          >
            Join Now
          </WhatsAppButton>

          <Link
            href="/visit"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full h-[42px] px-5 rounded-lg text-sm font-medium text-white bg-transparent border border-white/20 hover:border-white/50 transition-colors duration-150"
          >
            Book a Visit
          </Link>

          <p className="text-center text-xs text-[#A1A1AA] pt-1">
            Mon – Sat 5–9 AM &amp; 5–9 PM · Sun Closed
          </p>
        </div>
      </div>
    </>
  );
}
