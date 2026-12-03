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
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium rounded-full transition-[transform,background-color,border-color,color] duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";
const variants = {
  primary: "bg-ink text-white hover:bg-brand-700",
  secondary: "bg-brand-600 text-white hover:bg-brand-700",
  outline: "border border-zinc-300 text-zinc-900 bg-transparent hover:border-zinc-900",
};
const sizes = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-sm", lg: "px-7 py-3.5 text-base" };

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
