import {
  Github,
  Linkedin,
  Mail,
  Phone,
  FileText,
  TrendingUp,
  FileSearch,
  Bot,
  Wallet,
  Gauge,
  Plug,
  ShieldCheck,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/data";

/** Maps serialisable IconName strings (from data.ts) to Lucide components. */
export const iconMap: Record<IconName, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
  fileText: FileText,
  trendingUp: TrendingUp,
  fileSearch: FileSearch,
  bot: Bot,
  wallet: Wallet,
  gauge: Gauge,
  plug: Plug,
  shield: ShieldCheck,
  rocket: Rocket,
};

export function getIcon(name: IconName): LucideIcon {
  return iconMap[name];
}
