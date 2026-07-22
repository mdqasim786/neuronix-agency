"use client";

import { ReactNode } from "react";
import Link from "next/link";

interface PrimaryButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}

export default function PrimaryButton({
  href,
  onClick,
  children,
  className = "",
  type = "button",
}: PrimaryButtonProps) {
  const base =
    "bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg inline-flex items-center gap-2";

  if (href) {
    return (
      <Link href={href} className={`${base} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
