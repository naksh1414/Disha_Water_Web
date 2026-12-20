// Icon names an admin can pick for a service. Keep in step with ICONS in components/ServiceIcon.tsx.
export const SERVICE_ICONS = ["Activity", "ArchiveRestore", "Briefcase", "Building2", "Construction", "Cpu", "Eye", "FileCode", "FileCog", "FileText", "FlaskConical", "Hammer", "LayoutDashboard", "Leaf", "LifeBuoy", "PackageCheck", "PenTool", "RefreshCw", "Rocket", "ScanSearch", "SearchCheck", "Settings", "Shield", "ShieldCheck", "ShoppingCart", "Users", "Wrench", "Zap"] as const;
export type ServiceIconName = (typeof SERVICE_ICONS)[number];
export const SERVICE_GROUPS = ["Engineering & Design", "Supply & Construction", "Operation & Support", "Projects, Studies & Consultancy"] as const;
