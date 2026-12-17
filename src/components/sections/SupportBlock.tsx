import { Mail, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/whatsapp";

type Copy = { title: string; body: string; languagesLabel: string; call: string; whatsapp: string; email: string };

/** Support promise, staffed languages from config, and the three channels. */
export async function SupportBlock({ copy, whatsappMessage }: { copy: Copy; whatsappMessage: string }) {
  const t = await getTranslations("supportLanguage");
  const { contact } = site;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <h2 id="support-title" className="text-[1.9rem] font-bold sm:text-[2.4rem]">
          {copy.title}
        </h2>
        <p className="mt-3 max-w-xl text-lg text-ink-soft">{copy.body}</p>
        <p className="mt-6 font-semibold">{copy.languagesLabel}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {site.supportLanguages.map((l) => (
            <li key={l} className="rounded-md border-2 border-ink bg-card px-3 py-1 font-semibold">
              {t(l)}
            </li>
          ))}
        </ul>
      </div>
      <ul className="grid content-start gap-3">
        <li>
          <a href={`tel:${contact.phoneTel}`} className={buttonClass("secondary", "lg", "w-full flex-wrap justify-between gap-x-4 whitespace-normal py-2")} data-track="phone_click" data-position="support">
            <span className="inline-flex items-center gap-2">
              <Phone className="size-5" aria-hidden="true" />
              {copy.call}
            </span>
            <bdi dir="ltr" className="tabular-nums">
              {contact.phoneDisplay}
            </bdi>
          </a>
        </li>
        <li>
          <a
            href={whatsappHref(whatsappMessage)}
            target="_blank"
            rel="noopener"
            className={buttonClass("whatsapp", "lg", "w-full flex-wrap justify-between gap-x-4 whitespace-normal py-2")}
            data-track="whatsapp_click"
            data-position="support"
          >
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="size-5" />
              {copy.whatsapp}
            </span>
            <bdi dir="ltr" className="tabular-nums">
              {contact.phoneDisplay}
            </bdi>
          </a>
        </li>
        <li>
          <a href={`mailto:${contact.email}`} className={buttonClass("secondary", "lg", "w-full flex-wrap justify-between gap-x-4 whitespace-normal py-2")} data-track="email_click" data-position="support">
            <span className="inline-flex items-center gap-2">
              <Mail className="size-5" aria-hidden="true" />
              {copy.email}
            </span>
            <bdi dir="ltr" className="break-all">
              {contact.email}
            </bdi>
          </a>
        </li>
      </ul>
    </div>
  );
}
