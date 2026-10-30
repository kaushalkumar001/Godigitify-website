import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  theme?: "light" | "dark" | "colored" | "adaptive";
  src?: string;
}

export function Logo({
  className = "",
  size = "md",
  theme = "colored",
  src,
}: LogoProps) {
  // Height configurations - increased for bold brand impact
  const heightClasses = {
    sm: "h-7 sm:h-8",
    md: "h-9 sm:h-10 md:h-11",
    lg: "h-11 sm:h-12 md:h-14",
    xl: "h-14 sm:h-16",
  }[size];

  const logoSrc =
    src ||
    (theme === "dark"
      ? "/logo/GodigitifyCropWhite-logo.png"
      : "/logo/GodigitifyColoredLogo.png");

  return (
    <Link
      href="/"
      className={`inline-flex items-center select-none focus:outline-none rounded-lg ${className}`}
      aria-label="Godigitify Home"
    >
      <div className={`relative ${heightClasses} w-auto flex items-center`}>
        <Image
          src={logoSrc}
          alt="Godigitify™"
          width={240}
          height={56}
          priority
          className={`${heightClasses} w-auto object-contain`}
        />
      </div>
    </Link>
  );
}

export default Logo;

