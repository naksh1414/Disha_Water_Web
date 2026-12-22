import { Waves, FlaskConical, Droplets, Filter, ListFilter, Layers, Factory, Building2, Recycle, Gauge, Leaf, Settings, type LucideIcon } from "lucide-react";
import type { SolutionIconName } from "@/lib/solution-icons";

const ICONS: Record<SolutionIconName, LucideIcon> = { Waves, FlaskConical, Droplets, Filter, ListFilter, Layers, Factory, Building2, Recycle, Gauge, Leaf, Settings };

export default function SolutionIcon({ name, className, strokeWidth }: { name: string; className?: string; strokeWidth?: number }) {
  const Icon = ICONS[name as SolutionIconName] ?? Settings;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}
