import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "outlineDark";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-[0.01em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap cursor-pointer";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-[var(--shadow-brand)] hover:bg-brand-glow hover:-translate-y-0.5 active:translate-y-0",
  secondary: "bg-secondary text-navy hover:bg-mist hover:-translate-y-0.5",
  ghost: "text-navy hover:bg-secondary",
  onDark: "bg-white text-navy hover:bg-ice hover:-translate-y-0.5",
  outlineDark: "border border-white/30 text-white hover:bg-white/10 hover:border-white/60",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

export function swButtonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function SwButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={swButtonClass(variant, size, className)} {...props} />;
}

export function SwLink({
  to,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={swButtonClass(variant, size, className)}>
      {children}
    </Link>
  );
}

export function SwAnchor({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ComponentProps<"a"> & { variant?: Variant; size?: Size }) {
  return <a className={swButtonClass(variant, size, className)} {...props} />;
}
