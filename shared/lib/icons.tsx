import {
  Atom,
  BookOpen,
  Braces,
  Database,
  FlaskConical,
  Gauge,
  Globe,
  Layers,
  Palette,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const registry: Record<string, LucideIcon> = {
  atom: Atom,
  braces: Braces,
  database: Database,
  "flask-conical": FlaskConical,
  gauge: Gauge,
  globe: Globe,
  layers: Layers,
  palette: Palette,
  rocket: Rocket,
  "shield-check": ShieldCheck,
};

export function PhaseGlyph({ name, ...props }: { name: string } & React.ComponentProps<LucideIcon>) {
  const Icon = registry[name] ?? BookOpen;
  return <Icon {...props} />;
}
