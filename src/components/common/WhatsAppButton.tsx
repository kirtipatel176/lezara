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
    "inline-flex items-center justify-center select-none cursor-pointer transition-colors duration-200 text-center rounded-none";

  const sizeStyles = {
    sm: "text-[14px] px-4 py-2 min-h-[40px] gap-2 font-normal",
    md: "text-[14px] px-5 py-3 h-[51px] gap-2 font-normal",
    lg: "text-[16px] px-6 py-3 h-[54px] gap-2.5 font-normal",
  };

  const variantStyles = {
    primary:
      "bg-[#8B5CF6] text-[#09080A] hover:bg-[#9D74F7]",
    secondary:
      "bg-[#121014] text-[#ECEBEE] border border-[#374151] hover:border-[#8B5CF6] hover:bg-[#1F1B24]",
    white:
      "bg-[#ECEBEE] text-[#09080A] hover:bg-[#8B5CF6] hover:text-[#09080A]",
    link:
      "bg-transparent text-[#8E8D93] hover:text-[#ECEBEE] p-0 min-h-0 h-auto rounded-none gap-1 font-normal inline-flex",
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
