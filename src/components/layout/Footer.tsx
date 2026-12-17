import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { modules } from "@/config/modules";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { CookieSettingsButton } from "@/components/analytics/Analytics";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Wordmark } from "@/components/ui/Wordmark";
import { whatsappHref } from "@/lib/whatsapp";

const linkClass = "inline-flex min-h-10 items-center text-paper/85 hover:text-paper hover:underline underline-offset-4";

export async function Footer() {
  const t = await getTranslations();
  const { contact } = site;

  const companyLinks = [
    { href: "/who-its-for", label: t("nav.whoItsFor") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/e-invoicing", label: t("nav.eInvoicing") },
    { href: "/switch", label: t("nav.switch") },
    { href: "/support", label: t("nav.support") },
    { href: "/demo", label: t("nav.demo") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
        <div className="space-y-4">
          <Wordmark className="text-paper" />
          <p className="max-w-xs text-sm text-paper/75">{t("footer.supportHours")}</p>
          <div>
            <p className="text-sm font-semibold text-paper">{t("footer.supportLanguages")}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {site.supportLanguages.map((l) => (
                <li key={l} className="rounded-sm border border-paper/25 px-2 py-0.5 text-sm text-paper/85">
                  {t(`supportLanguage.${l}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-labelledby="footer-modules">
          <h2 id="footer-modules" className="mb-3 font-semibold text-kraft">
            {t("footer.modules")}
          </h2>
          <ul>
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/features/${m.slug}`} className={linkClass}>
                  {t(`modules.${m.slug}.name`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="mb-3 font-semibold text-kraft">
            {t("footer.company")}
          </h2>
          <ul>
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-semibold text-kraft">{t("footer.contact")}</h2>
          <ul className="space-y-1">
            <li>
              <a href={`tel:${contact.phoneTel}`} className={`${linkClass} gap-2`} data-track="phone_click" data-position="footer">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">{t("footer.phone")}: </span>
                <bdi dir="ltr" className="tabular-nums">{contact.phoneDisplay}</bdi>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref(t("whatsapp.default"))}
                target="_blank"
                rel="noopener"
                className={`${linkClass} gap-2`}
                data-track="whatsapp_click"
                data-position="footer"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                <span>{t("whatsapp.short")}</span>
                <bdi dir="ltr" className="tabular-nums">{contact.phoneDisplay}</bdi>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className={`${linkClass} gap-2`} data-track="email_click" data-position="footer">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">{t("footer.email")}: </span>
                <bdi dir="ltr">{contact.email}</bdi>
              </a>
            </li>
            <li className="flex gap-2 pt-1 text-paper/85">
              <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <address className="not-italic" aria-label={t("footer.address")}>
                {contact.addressLines.map((line) => (
                  <bdi key={line} dir="ltr" className="block">
                    {line}
                  </bdi>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-paper/70 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>
            {t("footer.rights", { year: new Date().getFullYear(), brand: site.brandName })}
            {site.tradeLicenceNumber ? (
              <span className="ms-3">
                {t("footer.licence")} <bdi dir="ltr">{site.tradeLicenceNumber}</bdi>
              </span>
            ) : null}
          </p>
          <ul className="flex gap-4" aria-label={t("footer.legal")}>
            <li>
              <Link href="/legal/privacy" className={linkClass}>
                {t("footer.privacy")}
              </Link>
            </li>
            <li>
              <Link href="/legal/terms" className={linkClass}>
                {t("footer.terms")}
              </Link>
            </li>
            <li>
              <CookieSettingsButton label={t("consent.settings")} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
