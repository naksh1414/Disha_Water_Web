import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "outline" | "light" | "glass";
  size?: "sm" | "md" | "lg";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  disabled?: boolean;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border font-semibold transition-[color,background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-12px_rgba(15,47,63,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";
const variants = {
  primary: "border-brand-600 bg-brand-600 text-white hover:bg-ink hover:border-ink",
  secondary: "border-ink bg-ink text-white hover:bg-brand-700 hover:border-brand-700",
  outline: "border-slate-300 bg-transparent text-ink hover:border-ink",
  light: "border-white bg-white text-ink hover:bg-brand-50",
  glass: "border-white/40 bg-transparent text-white hover:bg-white/10",
};
const sizes = { sm: "h-11 px-3.5 text-sm", md: "h-11 px-5 text-sm", lg: "h-12 px-7 text-base" };

export default function Button({
  children, href, onClick, type = "button", variant = "primary", size = "md",
  icon: Icon, iconPosition = "left", disabled, className = "",
}: Props) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const inner = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4" aria-hidden />}
      {children}
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4" aria-hidden />}
    </>
  );
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>;
}
