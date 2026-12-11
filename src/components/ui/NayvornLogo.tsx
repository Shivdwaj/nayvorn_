import React from "react";
import Image from "next/image";

interface NayvornLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function NayvornLogo({
  className = "",
  size = "md",
}: NayvornLogoProps) {
  const sizeClass =
    size === "lg"
      ? "h-12 w-auto"
      : size === "sm"
        ? "h-8 w-auto"
        : "h-10 w-auto";

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/nayvorn-logo.png"
        alt="Nayvorn"
        width={232}
        height={143}
        priority
        className={`${sizeClass} object-contain`}
      />
    </span>
  );
}
