import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import type { FormKind } from "@/lib/leads/schema";
import { LeadForm } from "./LeadForm";

/**
 * Server wrapper for a lead form: sends only the strings the form needs to
 * the browser, and offers WhatsApp when JavaScript is off.
 */
export async function FormBlock({
  kind,
  submitLabel,
  whatsappMessage,
  extra,
}: {
  kind: FormKind;
  submitLabel: string;
  whatsappMessage: string;
  extra?: Record<string, string>;
}) {
  const messages = await getMessages();
  const locale = await getLocale();
  const t = await getTranslations();
  const languageNames = Object.fromEntries(site.supportLanguages.map((l) => [l, t(`supportLanguage.${l}`)]));
  return (
    <>
      <NextIntlClientProvider locale={locale} messages={{ forms: messages.forms }}>
        <LeadForm
          kind={kind}
          extra={extra}
          submitLabel={submitLabel}
          languageNames={languageNames}
          turnstileSiteKey={process.env.TURNSTILE_SITE_KEY || undefined}
        />
      </NextIntlClientProvider>
      <noscript>
        <p className="mt-4 text-ink-soft">{t("forms.noscript")}</p>
        <div className="mt-3">
          <WhatsAppButton message={whatsappMessage} position={`noscript-${kind}`}>
            {t("cta.whatsapp")}
          </WhatsAppButton>
        </div>
      </noscript>
    </>
  );
}
