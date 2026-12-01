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
        "relative px-3 py-2 text-[14px] font-normal rounded-none",
        "transition-colors duration-150 outline-none",
        "focus-visible:ring-1 focus-visible:ring-[#8B5CF6]",
        isActive
          ? "text-[#ECEBEE]"
          : "text-[#8E8D93] hover:text-[#ECEBEE]"
      )}
    >
      {link.label}
      {/* Active violet underline indicator */}
      {isActive && (
        <span
          className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-[#8B5CF6]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

// ─── Main Header ─────────────────────────────────────────────────────────────

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const pathname = usePathname();
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // ── Scroll detection ──────────────────────────────────────────────────────

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-300 ease-in-out",
          scrolled || !isHome
            ? "bg-[#09080A]/95 backdrop-blur-md border-b border-[#1F1B24]"
            : "bg-gradient-to-b from-[#09080A]/80 via-[#09080A]/30 to-transparent border-b border-transparent"
        )}
        aria-label="Site navigation"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div
            className={cn(
              "flex items-center justify-between",
              "transition-all duration-300",
              scrolled || !isHome ? "h-16" : "h-20"
            )}
          >
            {/* ── Brand Logo ──────────────────────────────────────────── */}
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, { label: "Home", href: "/", sectionId: "hero" })}
              className="flex items-center gap-3 shrink-0 outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] py-1"
              aria-label="LE ZARA FITNESS — Home"
            >
              <BrandLogo variant="light" size="sm" />
              <span className="hidden md:inline text-[11px] font-normal tracking-[0.04em] border-l border-[#1F1B24] pl-3 text-[#8E8D93]">
                Kapadvanj
              </span>
            </Link>

            {/* ── Desktop Navigation ───────────────────────────────────── */}
            <nav
              className="hidden lg:flex items-center gap-1 xl:gap-2"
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
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/visit"
                className="text-[14px] font-normal px-4 py-2 rounded-none text-[#8E8D93] hover:text-[#ECEBEE] border border-transparent hover:border-[#374151] transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
              >
                Book a Visit
              </Link>

              <WhatsAppButton
                type="membership"
                variant="primary"
                size="sm"
              >
                Join Now
              </WhatsAppButton>
            </div>

            {/* ── Mobile: Book a Visit (compact) + Hamburger ──────────── */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/visit"
                className="hidden sm:inline-flex items-center text-[13px] font-normal px-3.5 py-2 rounded-none text-[#8E8D93] hover:text-[#ECEBEE] border border-[#1F1B24] transition-colors duration-150"
              >
                Book a Visit
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="flex items-center justify-center w-11 h-11 rounded-none text-[#ECEBEE] hover:bg-[#121014] transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ──────────────────────────────────────────── */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-[#09080A]/75 backdrop-blur-sm",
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
          "bg-[#09080A] text-[#ECEBEE] border-b border-[#1F1B24]",
          "flex flex-col",
          "transition-transform duration-300 ease-out",
          "will-change-transform",
          mobileOpen ? "translate-y-0" : "-translate-y-full"
        )}
        style={{ maxHeight: "100svh" }}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1F1B24]">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, { label: "Home", href: "/", sectionId: "hero" })}
            className="outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
            aria-label="LE ZARA FITNESS — Home"
          >
            <BrandLogo variant="light" size="sm" />
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-11 h-11 rounded-none text-[#ECEBEE] hover:bg-[#121014] transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Nav links */}
        <nav
          className="flex-1 overflow-y-auto px-5 py-6"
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
                      "px-3 py-3.5 rounded-none border-b border-[#1F1B24]/60",
                      "text-[16px] font-light tracking-[0.02em] leading-none",
                      "transition-colors duration-150 outline-none",
                      active
                        ? "text-[#ECEBEE]"
                        : "text-[#8E8D93] hover:text-[#ECEBEE]"
                    )}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span
                        className="w-1.5 h-1.5 bg-[#8B5CF6] shrink-0"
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
        <div className="px-5 pb-8 pt-4 border-t border-[#1F1B24] space-y-3">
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
            className="flex items-center justify-center gap-2 w-full h-[51px] px-5 rounded-none text-[14px] font-normal text-[#ECEBEE] bg-[#121014] border border-[#374151] hover:border-[#8B5CF6] transition-colors duration-150"
          >
            Book a Visit
          </Link>

          <p className="text-center text-[12px] text-[#8E8D93] pt-1">
            Mon – Sat 6 AM – 10 PM · Sun 7 AM – 1 PM
          </p>
        </div>
      </div>
    </>
  );
}
