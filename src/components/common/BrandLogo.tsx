import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  const sizeClasses = {
    sm: {
      icon: "w-7 h-7",
      title: "text-sm tracking-[0.16em]",
      subtitle: "text-[9px] tracking-[0.28em]",
      gap: "gap-2",
    },
    md: {
      icon: "w-8 h-8",
      title: "text-[15px] sm:text-base tracking-[0.18em]",
      subtitle: "text-[9px] tracking-[0.3em]",
      gap: "gap-2.5",
    },
    lg: {
      icon: "w-10 h-10",
      title: "text-lg sm:text-xl tracking-[0.18em]",
      subtitle: "text-[10px] tracking-[0.32em]",
      gap: "gap-3",
    },
  }[size];

  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        sizeClasses.gap,
        className
      )}
    >
      {/* Geometric LZ Monogram */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(sizeClasses.icon, "shrink-0")}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="0"
          stroke={isLight ? "#ECEBEE" : "#09080A"}
          strokeWidth="2"
        />
        {/* L */}
        <path
          d="M11 12V27H19"
          stroke={isLight ? "#ECEBEE" : "#09080A"}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Z */}
        <path
          d="M20 13H29L20.5 27H29.5"
          stroke="#8B5CF6"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-medium uppercase",
            sizeClasses.title,
            isLight ? "text-[#ECEBEE]" : "text-[#09080A]"
          )}
        >
          LE ZARA
        </span>
        <span
          className={cn(
            "font-sans font-normal uppercase mt-0.5",
            sizeClasses.subtitle,
            isLight ? "text-[#8E8D93]" : "text-[#6B696E]"
          )}
        >
          FITNESS
        </span>
      </span>
    </span>
  );
}
