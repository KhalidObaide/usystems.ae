import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/whatsapp";

type Copy = { phone: string; whatsapp: string; email: string; address: string; hours: string };

/** Phone, WhatsApp, email and address from config, each one tap away. */
export function ContactBlock({ copy, whatsappMessage, mapLink }: { copy: Copy; whatsappMessage: string; mapLink?: string }) {
  const c = site.contact;
  const row = "flex gap-4 border-b border-rule-strong py-4";
  const icon = "grid size-11 shrink-0 place-items-center rounded-md bg-paper-deep text-ink";
  return (
    <ul className="border-t-2 border-ink">
      <li className={row}>
        <span className={icon}>
          <Phone className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm text-ink-muted">{copy.phone}</span>
          <a href={`tel:${c.phoneTel}`} className="text-lg font-semibold underline-offset-4 hover:underline" data-track="phone_click" data-position="contact-block">
            <bdi dir="ltr">{c.phoneDisplay}</bdi>
          </a>
        </span>
      </li>
      <li className={row}>
        <span className={`${icon} text-[#128c4a]`}>
          <WhatsAppIcon className="size-5" />
        </span>
        <span>
          <span className="block text-sm text-ink-muted">{copy.whatsapp}</span>
          <a
            href={whatsappHref(whatsappMessage)}
            target="_blank"
            rel="noopener"
            className="text-lg font-semibold underline-offset-4 hover:underline"
            data-track="whatsapp_click"
            data-position="contact-block"
          >
            <bdi dir="ltr">{c.phoneDisplay}</bdi>
          </a>
        </span>
      </li>
      <li className={row}>
        <span className={icon}>
          <Mail className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm text-ink-muted">{copy.email}</span>
          <a href={`mailto:${c.email}`} className="text-lg font-semibold underline-offset-4 hover:underline" data-track="email_click" data-position="contact-block">
            <bdi dir="ltr">{c.email}</bdi>
          </a>
        </span>
      </li>
      <li className={row}>
        <span className={icon}>
          <MapPin className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm text-ink-muted">{copy.address}</span>
          <address className="not-italic">
            {c.addressLines.map((l) => (
              <bdi key={l} dir="ltr" className="block font-semibold">
                {l}
              </bdi>
            ))}
          </address>
          {mapLink ? (
            <a href={c.mapsUrl} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4">
              {mapLink}
            </a>
          ) : null}
        </span>
      </li>
      <li className={row}>
        <span className={icon}>
          <Clock className="size-5" aria-hidden="true" />
        </span>
        <span className="self-center text-lg font-semibold">{copy.hours}</span>
      </li>
    </ul>
  );
}
