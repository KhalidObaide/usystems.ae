import { site } from "@/config/site";

/** wa.me link with a pre-filled message in the page's language. */
export function whatsappHref(message: string): string {
  return `${site.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
