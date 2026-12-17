import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default async function NotFound() {
  const t = await getTranslations();
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="tabular-nums mb-3 text-sm font-semibold text-accent">404</p>
      <h1 className="text-4xl font-bold">{t("notFound.title")}</h1>
      <p className="mt-4 text-lg text-ink-soft">{t("notFound.body")}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" variant="secondary">
          {t("notFound.home")}
        </ButtonLink>
        <ButtonLink href="/pricing" variant="secondary">
          {t("notFound.pricing")}
        </ButtonLink>
        <WhatsAppButton message={t("whatsapp.default")} position="not-found">
          {t("notFound.whatsapp")}
        </WhatsAppButton>
      </div>
    </section>
  );
}
