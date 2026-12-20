import { Activity, ArchiveRestore, Briefcase, Building2, Construction, Cpu, Eye, FileCode, FileCog, FileText, FlaskConical, Hammer, LayoutDashboard, Leaf, LifeBuoy, PackageCheck, PenTool, RefreshCw, Rocket, ScanSearch, SearchCheck, Settings, Shield, ShieldCheck, ShoppingCart, Users, Wrench, Zap, type LucideIcon } from "lucide-react";
import type { ServiceIconName } from "@/lib/service-icons";

const ICONS: Record<ServiceIconName, LucideIcon> = { Activity, ArchiveRestore, Briefcase, Building2, Construction, Cpu, Eye, FileCode, FileCog, FileText, FlaskConical, Hammer, LayoutDashboard, Leaf, LifeBuoy, PackageCheck, PenTool, RefreshCw, Rocket, ScanSearch, SearchCheck, Settings, Shield, ShieldCheck, ShoppingCart, Users, Wrench, Zap };

export default function ServiceIcon({ name, className, strokeWidth }: { name: string; className?: string; strokeWidth?: number }) {
  const Icon = ICONS[name as ServiceIconName] ?? Settings;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}
