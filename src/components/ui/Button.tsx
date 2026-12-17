import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors duration-150 select-none";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-3.5 text-sm",
  md: "min-h-12 px-5 text-base",
  lg: "min-h-14 px-6 text-lg",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink shadow-[0_2px_0_0_var(--accent-hover)] hover:bg-accent-hover active:translate-y-px active:shadow-none",
  secondary: "border-2 border-ink bg-card text-ink hover:bg-paper-deep",
  whatsapp:
    "bg-whatsapp text-whatsapp-ink shadow-[0_2px_0_0_#159447] hover:bg-whatsapp-hover active:translate-y-px active:shadow-none",
  ghost: "text-ink underline-offset-4 hover:underline",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return [base, sizes[size], variants[variant], extra].filter(Boolean).join(" ");
}

type LinkHref = ComponentProps<typeof Link>["href"];

/** Internal link styled as a button; locale prefix is added automatically. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: { href: LinkHref; variant?: Variant; size?: Size; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className"
>) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

/** External link (tel:, wa.me, mailto:) styled as a button. */
export function ButtonAnchor({
  variant,
  size,
  className,
  children,
  ...rest
}: { variant?: Variant; size?: Size; className?: string; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "className"
>) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
