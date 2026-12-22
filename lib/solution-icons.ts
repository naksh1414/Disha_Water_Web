// Icon names an admin can pick for a solution. Keep in step with ICONS in components/SolutionIcon.tsx.
export const SOLUTION_ICONS = ["Waves", "FlaskConical", "Droplets", "Filter", "ListFilter", "Layers", "Factory", "Building2", "Recycle", "Gauge", "Leaf", "Settings"] as const;
export type SolutionIconName = (typeof SOLUTION_ICONS)[number];
