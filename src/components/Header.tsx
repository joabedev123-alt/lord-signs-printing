"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  SITE_CONFIG,
  isSpanishEnabled,
  type Locale,
} from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { SERVICES } from "@/content/services";
import { hasPortfolioItems } from "@/content/portfolio";
import {
  getQuotePath,
  getServicePath,
  localizePath,
  switchLocalePath,
} from "@/lib/routes";
import { EsFlagIcon, UsFlagIcon } from "./LanguageFlags";
import styles from "./Header.module.css";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const dict = getDictionary(locale);
  const pathname = usePathname() || "/";
  const showPortfolio = hasPortfolioItems();
  const showLanguageSwitcher = isSpanishEnabled();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setDesktopServicesOpen(false);
  }, [pathname]);

  // Escape key & focus return for mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setMobileOpen(false);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return undefined;
  }, [mobileOpen]);

  // Close desktop services dropdown on Escape or outside click
  useEffect(() => {
    if (!desktopServicesOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDesktopServicesOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopServicesOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [desktopServicesOpen]);

  const homeHref = localizePath(locale, "/");
  const servicesHref = localizePath(locale, "/services");
  const portfolioHref = localizePath(locale, "/portfolio");
  const aboutHref = localizePath(locale, "/about");
  const contactHref = localizePath(locale, "/contact");
  const quoteHref = getQuotePath(locale);

  const isActive = (href: string) => {
    if (href === "/" || href === "/es") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={styles.header}>
      <div className="cmy-bar" aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <Link
          href={homeHref}
          className={styles.brandLink}
          aria-label={`${SITE_CONFIG.businessName} — ${dict.nav.home}`}
        >
          <Image
            src="/images/brand/logo-header.png"
            alt={SITE_CONFIG.businessName}
            width={220}
            height={54}
            priority
            className={styles.brandLogo}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={styles.desktopNav}
          aria-label={dict.nav.mainNavigationLabel}
        >
          <Link
            href={homeHref}
            className={`${styles.navLink} ${isActive(homeHref) ? styles.navLinkActive : ""}`}
          >
            {dict.nav.home}
          </Link>

          <div
            ref={dropdownRef}
            className={styles.dropdownWrapper}
            onMouseEnter={() => setDesktopServicesOpen(true)}
            onMouseLeave={() => setDesktopServicesOpen(false)}
          >
            <button
              type="button"
              className={`${styles.navLink} ${styles.dropdownTrigger} ${
                isActive(servicesHref) ? styles.navLinkActive : ""
              }`}
              aria-expanded={desktopServicesOpen}
              aria-haspopup="true"
              aria-controls="desktop-services-menu"
              onClick={() => setDesktopServicesOpen((prev) => !prev)}
            >
              <span>{dict.nav.services}</span>
              <i
                className={`bi bi-chevron-down ${styles.chevron} ${
                  desktopServicesOpen ? styles.chevronOpen : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {desktopServicesOpen && (
              <div
                id="desktop-services-menu"
                className={styles.dropdownPanel}
                role="region"
                aria-label={dict.nav.servicesMenuLabel}
              >
                <div className={styles.dropdownList}>
                  {SERVICES.map((service) => {
                    const href = getServicePath(locale, service.slug);
                    const content = service.content[locale];
                    return (
                      <Link
                        key={service.slug}
                        href={href}
                        className={`${styles.dropdownItem} ${
                          pathname === href ? styles.dropdownItemActive : ""
                        }`}
                        onClick={() => setDesktopServicesOpen(false)}
                      >
                        <span className={styles.dropdownIcon} aria-hidden="true">
                          <i className={`bi ${service.icon}`} />
                        </span>
                        <span className={styles.dropdownText}>
                          <span className={styles.dropdownTitle}>
                            {content.name}
                          </span>
                          <span className={styles.dropdownDesc}>
                            {content.editorialTag}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className={styles.dropdownFooter}>
                  <Link
                    href={servicesHref}
                    className={styles.dropdownAllLink}
                    onClick={() => setDesktopServicesOpen(false)}
                  >
                    <span>{dict.nav.allServices}</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {showPortfolio && (
            <Link
              href={portfolioHref}
              className={`${styles.navLink} ${isActive(portfolioHref) ? styles.navLinkActive : ""}`}
            >
              {dict.nav.portfolio}
            </Link>
          )}

          <Link
            href={aboutHref}
            className={`${styles.navLink} ${isActive(aboutHref) ? styles.navLinkActive : ""}`}
          >
            {dict.nav.about}
          </Link>

          <Link
            href={contactHref}
            className={`${styles.navLink} ${isActive(contactHref) ? styles.navLinkActive : ""}`}
          >
            {dict.nav.contact}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className={styles.actions}>
          {showLanguageSwitcher && (
            <div
              className={styles.langSwitcher}
              role="group"
              aria-label={dict.nav.languageSwitcherLabel}
            >
              <Link
                href={switchLocalePath(pathname, "en")}
                className={`${styles.langOption} ${locale === "en" ? styles.langActive : ""}`}
                hrefLang="en-US"
                aria-label="English (US)"
                aria-current={locale === "en" ? "page" : undefined}
                title="English (US)"
              >
                <UsFlagIcon className={styles.flagIcon} />
                <span>EN</span>
              </Link>
              <Link
                href={switchLocalePath(pathname, "es")}
                className={`${styles.langOption} ${locale === "es" ? styles.langActive : ""}`}
                hrefLang="es"
                aria-label="Español"
                aria-current={locale === "es" ? "page" : undefined}
                title="Español"
              >
                <EsFlagIcon className={styles.flagIcon} />
                <span>ES</span>
              </Link>
            </div>
          )}

          <Link href={quoteHref} className={`btn btn-primary btn-sm ${styles.desktopCta}`}>
            {dict.nav.requestQuote}
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.mobileToggle}
            aria-label={dict.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen(true)}
          >
            <i className="bi bi-list" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className={styles.mobileOverlay} onClick={() => setMobileOpen(false)}>
          <div
            id="mobile-navigation-drawer"
            className={styles.mobileDrawer}
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.mobileNavigationLabel}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.mobileHeader}>
              <Image
                src="/images/brand/logo-header.png"
                alt={SITE_CONFIG.businessName}
                width={180}
                height={44}
                className={styles.mobileLogo}
              />
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.mobileClose}
                aria-label={dict.nav.closeMenu}
                onClick={() => setMobileOpen(false)}
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>

            <nav
              className={styles.mobileNav}
              aria-label={dict.nav.mobileNavigationLabel}
            >
              <Link
                href={homeHref}
                className={`${styles.mobileLink} ${isActive(homeHref) ? styles.mobileLinkActive : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {dict.nav.home}
              </Link>

              <div className={styles.mobileAccordion}>
                <button
                  type="button"
                  className={styles.mobileAccordionTrigger}
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-submenu"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>{dict.nav.services}</span>
                  <i
                    className={`bi bi-chevron-down ${styles.chevron} ${
                      mobileServicesOpen ? styles.chevronOpen : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div
                    id="mobile-services-submenu"
                    className={styles.mobileSubmenu}
                  >
                    <Link
                      href={servicesHref}
                      className={styles.mobileSublink}
                      onClick={() => setMobileOpen(false)}
                    >
                      <i className="bi bi-grid" aria-hidden="true" />
                      <span>{dict.nav.allServices}</span>
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={getServicePath(locale, service.slug)}
                        className={styles.mobileSublink}
                        onClick={() => setMobileOpen(false)}
                      >
                        <i className={`bi ${service.icon}`} aria-hidden="true" />
                        <span>{service.content[locale].name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {showPortfolio && (
                <Link
                  href={portfolioHref}
                  className={`${styles.mobileLink} ${isActive(portfolioHref) ? styles.mobileLinkActive : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {dict.nav.portfolio}
                </Link>
              )}

              <Link
                href={aboutHref}
                className={`${styles.mobileLink} ${isActive(aboutHref) ? styles.mobileLinkActive : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {dict.nav.about}
              </Link>

              <Link
                href={contactHref}
                className={`${styles.mobileLink} ${isActive(contactHref) ? styles.mobileLinkActive : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {dict.nav.contact}
              </Link>

              {showLanguageSwitcher && (
                <div className={styles.mobileLangRow}>
                  <Link
                    href={switchLocalePath(pathname, "en")}
                    className={`${styles.mobileLangBtn} ${locale === "en" ? styles.mobileLangActive : ""}`}
                    hrefLang="en-US"
                    onClick={() => setMobileOpen(false)}
                  >
                    <UsFlagIcon className={styles.flagIcon} />
                    <span>English</span>
                  </Link>
                  <Link
                    href={switchLocalePath(pathname, "es")}
                    className={`${styles.mobileLangBtn} ${locale === "es" ? styles.mobileLangActive : ""}`}
                    hrefLang="es"
                    onClick={() => setMobileOpen(false)}
                  >
                    <EsFlagIcon className={styles.flagIcon} />
                    <span>Español</span>
                  </Link>
                </div>
              )}
            </nav>

            <div className={styles.mobileFooter}>
              <Link
                href={quoteHref}
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => setMobileOpen(false)}
              >
                {dict.nav.requestQuote}
              </Link>
              <a
                href={SITE_CONFIG.phone.href}
                className="btn btn-secondary-light"
                style={{ width: "100%" }}
              >
                <i className="bi bi-telephone-fill" aria-hidden="true" />
                <span>{SITE_CONFIG.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
