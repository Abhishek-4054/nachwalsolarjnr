import {
  Home,
  Building2,
  Factory,
  Droplets,
  Lamp,
  Gauge,
  Wrench,
  Settings2,
  Sparkles,
  ShieldCheck,
  Hammer,
  FileCheck2,
  GraduationCap,
  BadgeCheck,
  HardHat,
  Headset,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Factory,
  Droplets,
  Lamp,
  Gauge,
  Wrench,
  Settings2,
  Sparkles,
  ShieldCheck,
  Hammer,
  FileCheck2,
  GraduationCap,
  BadgeCheck,
  HardHat,
  Headset,
  Zap,
};

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? Zap;
  return <Icon className={className} />;
}
