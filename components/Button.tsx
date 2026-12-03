import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  disabled?: boolean;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
const variants = {
  primary: "bg-brand-700 text-white shadow-sm hover:bg-brand-800 hover:shadow-md",
  secondary: "bg-slate-900 text-white hover:bg-slate-700",
  outline: "border border-slate-300 text-slate-800 hover:border-brand-700 hover:text-brand-700 bg-white",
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
