import {
  BookOpen,
  Blocks,
  Bot,
  Cloud,
  Compass,
  Crown,
  Database,
  ShieldCheck,
  Terminal,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";

const registry: Record<string, LucideIcon> = {
  terminal: Terminal,
  zap: Zap,
  database: Database,
  webhook: Webhook,
  cloud: Cloud,
  compass: Compass,
  bot: Bot,
  "shield-check": ShieldCheck,
  blocks: Blocks,
  crown: Crown,
};

export function PhaseGlyph({ name, ...props }: { name: string } & React.ComponentProps<LucideIcon>) {
  const Icon = registry[name] ?? BookOpen;
  return <Icon {...props} />;
}
