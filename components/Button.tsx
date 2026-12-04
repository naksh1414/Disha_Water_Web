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
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold rounded-full transition-[transform,box-shadow,background-color,border-color,color] duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";
const variants = {
  primary: "text-white bg-gradient-to-r from-brand-600 to-accent-500 shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-brand-600/30 hover:-translate-y-0.5",
  secondary: "bg-brand-900 text-white hover:bg-brand-800",
  outline: "border-2 border-brand-200 text-brand-700 bg-white hover:border-brand-500 hover:bg-brand-50",
  light: "bg-white text-brand-800 shadow-lg shadow-black/10 hover:-translate-y-0.5 hover:bg-brand-50",
  glass: "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};
const sizes = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" };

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
