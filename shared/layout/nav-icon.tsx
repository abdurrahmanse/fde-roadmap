import { BarChart3, Compass, Cpu } from "lucide-react";
import type { NavIconKey } from "@/shared/config/site";

export function NavItemIcon({ name, size = 15 }: { name: NavIconKey; size?: number }) {
  switch (name) {
    case "compass":
      return <Compass size={size} aria-hidden />;
    case "cpu":
      return <Cpu size={size} aria-hidden />;
    case "bar-chart":
      return <BarChart3 size={size} aria-hidden />;
  }
}
