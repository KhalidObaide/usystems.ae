import { getTranslations } from "next-intl/server";
import { modules } from "@/config/modules";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { StartFreeLink } from "@/components/ui/StartFreeLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Wordmark } from "@/components/ui/Wordmark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ModulesMenu } from "./ModulesMenu";
import { NavLink } from "./NavLink";

const navLinkClass =
  "flex min-h-11 items-center rounded-md px-3 text-[0.95rem] font-medium text-ink hover:bg-paper-deep aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

export async function Header() {
  const t = await getTranslations();

  const menuModules = modules.map((m) => ({
    slug: m.slug,
    name: t(`modules.${m.slug}.name`),
    short: t(`modules.${m.slug}.short`),
    icon: <ModuleIcon name={m.icon} />,
    soon: m.status === "soon" ? t("common.comingSoon") : undefined,
  }));

  const primaryLinks = [
    { href: "/e-invoicing", label: t("nav.eInvoicing") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/support", label: t("nav.support") },
  ];

  const secondaryLinks = [
    { href: "/who-its-for", label: t("nav.whoItsFor") },
    { href: "/switch", label: t("nav.switch") },
    { href: "/demo", label: t("nav.demo") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const homeLink = (
    <Link href="/" className="flex min-h-11 items-center" aria-label={t("nav.home")}>
      <Wordmark />
    </Link>
  );

  // No backdrop-filter on the header: it would trap the fixed mobile drawer inside it.
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        {homeLink}

        <nav aria-label={t("nav.mainNav")} className="ms-4 hidden flex-1 items-center gap-0.5 lg:flex">
          <ModulesMenu
            label={t("nav.howItWorks")}
            menuLabel={t("nav.modulesMenu")}
            wholeFlowLabel={t("nav.wholeFlow")}
            modules={menuModules}
          />
          {primaryLinks.map((l) => (
            <NavLink key={l.href} href={l.href} className={navLinkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1 lg:ms-0">
          <LanguageSwitcher label={t("nav.language")} />
          <StartFreeLink size="sm" position="header" className="hidden sm:inline-flex">
            {t("nav.startFree")}
          </StartFreeLink>
          <div className="lg:hidden">
            <MobileMenu openLabel={t("nav.openMenu")} closeLabel={t("nav.closeMenu")} title={<Wordmark />}>
              <nav aria-label={t("nav.mainNav")} className="space-y-6">
                <section>
                  <Link href="/features" className="mb-2 flex min-h-11 items-center text-lg font-semibold text-ink">
                    {t("nav.howItWorks")}
                  </Link>
                  <ol className="space-y-0.5 border-s-2 border-rule ps-3">
                    {menuModules.map((m, i) => (
                      <li key={m.slug}>
                        <Link
                          href={`/features/${m.slug}`}
                          className="flex min-h-11 items-center gap-3 rounded-md px-2 text-ink hover:bg-paper-deep"
                        >
                          <span className="tabular-nums w-4 text-sm text-ink-muted">{i + 1}</span>
                          {m.icon}
                          <span>{m.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
                <ul className="space-y-0.5 border-t border-rule pt-4">
                  {[...primaryLinks, ...secondaryLinks].map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex min-h-11 items-center px-2 text-lg text-ink hover:bg-paper-deep">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <section className="border-t border-rule pt-4">
                  <p className="mb-2 text-sm font-semibold text-ink-muted">{t("nav.language")}</p>
                  <LanguageSwitcher label={t("nav.language")} variant="list" />
                </section>
                <div className="grid gap-2 border-t border-rule pt-4">
                  <StartFreeLink size="lg" position="drawer">
                    {t("cta.start", { months: site.offer.freeMonths })}
                  </StartFreeLink>
                  <WhatsAppButton size="lg" message={t("whatsapp.default")} position="drawer">
                    {t("cta.whatsapp")}
                  </WhatsAppButton>
                </div>
              </nav>
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
