import {
  ArrowLeftRight,
  Ban,
  Banknote,
  Bell,
  BookOpenCheck,
  ChartPie,
  CircleCheck,
  CircleX,
  ClipboardCheck,
  Coins,
  Download,
  FileText,
  IdCard,
  Inbox,
  Landmark,
  PackageOpen,
  Printer,
  Route,
  Scale,
  Send,
  ShieldAlert,
  ShoppingCart,
  Smartphone,
  Tags,
  Undo2,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import type { ModuleIconName } from "@/config/modules";
import type { StepIconName } from "@/content/en/modules/types";
import { ModuleIcon } from "./ModuleIcon";

const stepIcons: Record<StepIconName, LucideIcon> = {
  ArrowLeftRight,
  Ban,
  Banknote,
  Bell,
  BookOpenCheck,
  ChartPie,
  CircleCheck,
  CircleX,
  ClipboardCheck,
  Coins,
  Download,
  FileText,
  IdCard,
  Inbox,
  Landmark,
  PackageOpen,
  Printer,
  Route,
  Scale,
  Send,
  ShieldAlert,
  ShoppingCart,
  Smartphone,
  Tags,
  Undo2,
  Warehouse,
};

/** Icon for a "How it works" step: a step icon or any module icon. */
export function StepIcon({ name, className = "size-6" }: { name: StepIconName | ModuleIconName; className?: string }) {
  const Icon = stepIcons[name as StepIconName];
  if (Icon) return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
  return <ModuleIcon name={name as ModuleIconName} className={className} />;
}
