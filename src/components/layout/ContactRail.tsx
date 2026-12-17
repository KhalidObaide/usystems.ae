import { getTranslations } from "next-intl/server";
import { StartFreeLink } from "@/components/ui/StartFreeLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * Phones: a fixed bottom bar with WhatsApp and Start free, in thumb reach.
 * Larger screens: a floating WhatsApp button in the end-side corner.
 */
export async function ContactRail() {
  const t = await getTranslations();
  const href = whatsappHref(t("whatsapp.default"));

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={href}
            target="_blank"
            rel="noopener"
            data-track="whatsapp_click"
            data-position="bottom-bar"
            className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-whatsapp font-semibold text-whatsapp-ink"
          >
            <WhatsAppIcon className="size-5" />
            {t("whatsapp.short")}
          </a>
          <StartFreeLink position="bottom-bar">{t("nav.startFree")}</StartFreeLink>
        </div>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener"
        aria-label={t("whatsapp.floating")}
        title={t("whatsapp.floating")}
        data-track="whatsapp_click"
        data-position="floating"
        className="fixed end-6 bottom-6 z-40 hidden size-16 place-items-center rounded-full bg-whatsapp text-whatsapp-ink shadow-[0_6px_20px_-4px_rgb(0_0_0/0.35)] transition-transform hover:scale-105 md:grid"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  );
}
