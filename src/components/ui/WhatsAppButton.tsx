import type { ReactNode } from "react";
import { whatsappHref } from "@/lib/whatsapp";
import { ButtonAnchor } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = {
  /** Pre-filled message, already in the page's language. */
  message: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Where on the page the button sits, for the whatsapp_click event. */
  position: string;
};

export function WhatsAppButton({ message, children, size = "md", className, position }: Props) {
  return (
    <ButtonAnchor
      variant="whatsapp"
      size={size}
      className={className}
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener"
      data-track="whatsapp_click"
      data-position={position}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
    </ButtonAnchor>
  );
}
