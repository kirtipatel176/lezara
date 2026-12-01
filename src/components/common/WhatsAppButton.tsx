"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, WhatsAppInquiryType } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  type?: WhatsAppInquiryType;
  customMessage?: string;
  variant?: "primary" | "secondary" | "link" | "white";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function WhatsAppButton({
  type = "general",
  customMessage,
  variant = "primary",
  size = "md",
  showArrow = false,
  children,
  className,
  ...props
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(type, customMessage);

  const baseStyles =
    "inline-flex items-center justify-center select-none cursor-pointer transition-all duration-200 text-center";

  const sizeStyles = {
    sm: "text-sm px-4 py-2 h-[38px] rounded-xl gap-1.5 font-semibold tracking-[-0.01em]",
    md: "text-sm sm:text-base px-5 py-2.5 h-[42px] rounded-xl gap-2 font-semibold tracking-[-0.01em]",
    lg: "text-base px-6 py-3 h-[46px] rounded-xl gap-2 font-semibold tracking-[-0.01em]",
  };

  const variantStyles = {
    primary:
      "bg-white text-black hover:bg-white/90",
    secondary:
      "bg-transparent text-white border border-white/20 hover:border-white/50 hover:bg-white/5 rounded-sm",
    white:
      "bg-white text-black hover:bg-white/90",
    link:
      "bg-transparent text-[#A1A1AA] hover:text-white p-0 min-h-0 h-auto rounded-none gap-1 font-normal inline-flex",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        baseStyles,
        variant !== "link" ? sizeStyles[size] : "",
        variantStyles[variant],
        className
      )}
      aria-label={typeof children === "string" ? children : "Inquire with Le Zara Fitness on WhatsApp"}
      {...props}
    >
      <span>{children || "Inquire on WhatsApp"}</span>
      {showArrow && (
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </a>
  );
}
