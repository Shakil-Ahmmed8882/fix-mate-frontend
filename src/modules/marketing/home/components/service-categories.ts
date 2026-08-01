import { Droplet, Zap, Sparkles, PaintRoller, Hammer, Wind, type LucideIcon } from "lucide-react";

export interface ServiceCategory {
  label: string;
  description: string;
  icon: LucideIcon;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { label: "Plumbing", description: "Leaks, clogs, installs", icon: Droplet },
  { label: "Electrical", description: "Wiring, fixtures, panels", icon: Zap },
  { label: "Cleaning", description: "Deep clean, move-out", icon: Sparkles },
  { label: "Painting", description: "Interior & exterior", icon: PaintRoller },
  { label: "Repairs", description: "General handywork", icon: Hammer },
  { label: "HVAC", description: "Heating & cooling", icon: Wind },
];
