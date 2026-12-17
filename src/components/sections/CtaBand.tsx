import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { container } from "@/components/ui/Section";
import { StartFreeLink } from "@/components/ui/StartFreeLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { OfferStrip } from "./OfferStrip";

/** The closing band on every page: the offer and the two actions. */
export async function CtaBand({ whatsappMessage }: { whatsappMessage: string }) {
  const t = await getTranslations("cta");
  const months = site.offer.freeMonths;
  return (
    <section aria-labelledby="cta-title" className="bg-ink text-paper">
      <div className={`${container} py-14 md:py-20`}>
        <h2 id="cta-title" className="max-w-3xl text-[2.1rem] font-bold sm:text-5xl">
          {t("title", { months })}
        </h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <StartFreeLink size="lg" position="cta-band">
            {t("start", { months })}
          </StartFreeLink>
          <WhatsAppButton size="lg" message={whatsappMessage} position="cta-band">
            {t("whatsapp")}
          </WhatsAppButton>
        </div>
        <OfferStrip tone="dark" className="mt-10" />
      </div>
    </section>
  );
}
