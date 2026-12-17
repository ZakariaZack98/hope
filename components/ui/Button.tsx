import React from "react";
import Link from "next/link";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-burgundy"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonShape = "pill" | "rounded";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  href?: string;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#8E1245] hover:bg-[#760E39] active:bg-[#5E0B2D] text-white shadow-[0_4px_14px_rgba(142,18,69,0.28)]",
  secondary:
    "bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white shadow-md",
  outline:
    "bg-white hover:bg-[#FFF9FB] text-[#2B1B24] border border-[#E6D6DD] hover:border-[#D4B8C4] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
  "outline-burgundy":
    "bg-white hover:bg-[#FFF5F8] text-[#2B1B24] border border-[#8E1245]/80 hover:border-[#8E1245] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
  ghost:
    "bg-transparent hover:bg-rose-50 text-[#8E1245]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs sm:text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3 text-base",
};

const SHAPE_CLASSES: Record<ButtonShape, string> = {
  pill: "rounded-full",
  rounded: "rounded-[10px]",
};

/**
 * Reusable Button component supporting both <button> and Next.js <Link> navigation.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  shape = "pill",
  href,
  className = "",
  icon,
  iconPosition = "right",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed";

  const combinedClasses = `${baseStyles} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${SHAPE_CLASSES[shape]} ${className}`;

  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className="mr-1.5 inline-flex items-center shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="ml-1.5 inline-flex items-center shrink-0">{icon}</span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
