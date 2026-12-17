import { Calculator, CalendarClock, FileCheck2, PackageCheck, ReceiptText, Ship, Truck, Users, type LucideIcon } from "lucide-react";
import type { ModuleIconName } from "@/config/modules";

const icons: Record<ModuleIconName, LucideIcon> = {
  Ship,
  PackageCheck,
  ReceiptText,
  Truck,
  CalendarClock,
  Calculator,
  FileCheck2,
  Users,
};

export function ModuleIcon({ name, className = "size-5" }: { name: ModuleIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
