import Link from "next/link";
import Image from "next/image";
import {
  SITE_CONFIG,
  getActiveSocialLinks,
  type Locale,
} from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { SERVICES } from "@/content/services";
import { hasPortfolioItems } from "@/content/portfolio";
import { getServicePath, localizePath } from "@/lib/routes";
import { buildDefaultWhatsappUrl } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const showPortfolio = hasPortfolioItems();
  const socialLinks = getActiveSocialLinks();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="cmy-bar" aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandColumn}>
          <Link
            href={localizePath(locale, "/")}
            className={styles.logoLink}
            aria-label={SITE_CONFIG.businessName}
          >
            <Image
              src="/images/brand/logo-footer.png"
              alt={SITE_CONFIG.businessName}
              width={220}
              height={54}
              className={styles.logo}
            />
          </Link>
          <p className={styles.tagline}>{SITE_CONFIG.tagline[locale]}</p>
          <p className={styles.city}>{SITE_CONFIG.city}</p>

          {socialLinks.length > 0 && (
            <div className={styles.socialRow}>
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={social.label}
                >
                  <i className={`bi ${social.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <a
            href={SITE_CONFIG.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.reviewsLink}
          >
            <i className="bi bi-star-fill" aria-hidden="true" />
            <span>{dict.footer.googleReviews}</span>
          </a>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>{dict.footer.servicesHeading}</h2>
          <ul className={styles.list}>
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={getServicePath(locale, service.slug)}
                  className={styles.link}
                >
                  {service.content[locale].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>{dict.footer.companyHeading}</h2>
          <ul className={styles.list}>
            <li>
              <Link href={localizePath(locale, "/")} className={styles.link}>
                {dict.nav.home}
              </Link>
            </li>
            <li>
              <Link
                href={localizePath(locale, "/services")}
                className={styles.link}
              >
                {dict.nav.services}
              </Link>
            </li>
            {showPortfolio && (
              <li>
                <Link
                  href={localizePath(locale, "/portfolio")}
                  className={styles.link}
                >
                  {dict.nav.portfolio}
                </Link>
              </li>
            )}
            <li>
              <Link
                href={localizePath(locale, "/about")}
                className={styles.link}
              >
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link
                href={localizePath(locale, "/contact")}
                className={styles.link}
              >
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>{dict.footer.contactHeading}</h2>
          <ul className={styles.contactList}>
            <li className={styles.contactItem}>
              <i className="bi bi-geo-alt-fill" aria-hidden="true" />
              <a
                href={SITE_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {SITE_CONFIG.address.display}
              </a>
            </li>
            <li className={styles.contactItem}>
              <i className="bi bi-telephone-fill" aria-hidden="true" />
              <a href={SITE_CONFIG.phone.href} className={styles.link}>
                {SITE_CONFIG.phone.display}
              </a>
            </li>
            <li className={styles.contactItem}>
              <i className="bi bi-envelope-fill" aria-hidden="true" />
              <a href={SITE_CONFIG.email.href} className={styles.link}>
                {SITE_CONFIG.email.display}
              </a>
            </li>
            <li className={styles.contactItem}>
              <i className="bi bi-whatsapp" aria-hidden="true" />
              <a
                href={buildDefaultWhatsappUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {dict.contactPage.whatsappLinkText}
              </a>
            </li>
            <li className={styles.contactItem}>
              <i className="bi bi-clock-fill" aria-hidden="true" />
              <span>{SITE_CONFIG.hours[locale]}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.shippingBar}>
        <div className={`container ${styles.shippingInner}`}>
          <div className={styles.shippingCopy}>
            <h2 className={styles.shippingHeading}>
              {dict.footer.shippingHeading}
            </h2>
            <p className={styles.shippingBody}>{dict.footer.shippingBody}</p>
          </div>
          <ul className={styles.carrierList} aria-label={dict.footer.shippingHeading}>
            {SITE_CONFIG.shippingCarriers.map((carrier) => (
              <li
                key={carrier.id}
                className={`${styles.carrierBadge} ${styles[`carrier_${carrier.id}`]}`}
              >
                <span>{carrier.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            © {currentYear} {SITE_CONFIG.businessName}. {dict.footer.rights}
          </p>
          <a
            href={SITE_CONFIG.credits.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.creditLink}
          >
            {SITE_CONFIG.credits.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
