import { BarChart3, Sheet, Database, Code2, PieChart, Brain, Sparkles, Bot, Briefcase, Target, Layers, FolderKanban, FileText, Mic, CheckCircle2, Factory, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  chart: BarChart3, sheet: Sheet, database: Database, code: Code2, pie: PieChart, brain: Brain, sparkles: Sparkles, bot: Bot,
  briefcase: Briefcase, target: Target, layers: Layers, folder: FolderKanban, file: FileText, mic: Mic, check: CheckCircle2, industry: Factory,
};
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Sparkles;
  return <C className={className} aria-hidden />;
}
