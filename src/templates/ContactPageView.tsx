import { Suspense } from "react";
import { SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import type { ServiceSlug } from "@/content/services";
import { buildDefaultWhatsappUrl } from "@/lib/whatsapp";
import { QuoteForm } from "@/components/QuoteForm";
import styles from "./ContactPageView.module.css";

interface ContactPageViewProps {
  locale: Locale;
  initialService?: ServiceSlug | "";
}

export function ContactPageView({
  locale,
  initialService = "",
}: ContactPageViewProps) {
  const dict = getDictionary(locale);

  return (
    <>
      <section className={styles.hero} aria-labelledby="contact-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <span className="eyebrow eyebrow-dark">
              {dict.contactPage.eyebrow}
            </span>
            <h1 id="contact-heading" className={styles.title}>
              {dict.contactPage.title}
            </h1>
            <p className={styles.subtitle}>{dict.contactPage.subtitle}</p>
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={`container ${styles.grid}`}>
          {/* Contact Information */}
          <aside
            className={styles.infoColumn}
            aria-labelledby="contact-info-heading"
          >
            <div className={styles.infoCard}>
              <h2 id="contact-info-heading" className={styles.infoTitle}>
                {dict.contactPage.infoTitle}
              </h2>

              <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <i className="bi bi-telephone-fill" />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {dict.contactPage.phoneLabel}
                    </span>
                    <a
                      href={SITE_CONFIG.phone.href}
                      className={styles.infoValueLink}
                    >
                      {SITE_CONFIG.phone.display}
                    </a>
                  </div>
                </li>

                <li className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <i className="bi bi-whatsapp" />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {dict.contactPage.whatsappLabel}
                    </span>
                    <a
                      href={buildDefaultWhatsappUrl(locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.infoValueLink}
                    >
                      {dict.contactPage.whatsappLinkText} ({SITE_CONFIG.phone.display})
                    </a>
                  </div>
                </li>

                <li className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <i className="bi bi-envelope-fill" />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {dict.contactPage.emailLabel}
                    </span>
                    <a
                      href={SITE_CONFIG.email.href}
                      className={styles.infoValueLink}
                    >
                      {SITE_CONFIG.email.display}
                    </a>
                  </div>
                </li>

                <li className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <i className="bi bi-geo-alt-fill" />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {dict.contactPage.addressLabel}
                    </span>
                    <span className={styles.infoValue}>
                      {SITE_CONFIG.address.display}
                    </span>
                    <a
                      href={SITE_CONFIG.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.directionsLink}
                    >
                      <span>{dict.contactPage.getDirections}</span>
                      <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <i className="bi bi-clock-fill" />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {dict.contactPage.hoursLabel}
                    </span>
                    <span className={styles.infoValue}>
                      {SITE_CONFIG.hours[locale]}
                    </span>
                  </div>
                </li>

                <li className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <i className="bi bi-star-fill" />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {dict.footer.googleReviews}
                    </span>
                    <a
                      href={SITE_CONFIG.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.infoValueLink}
                    >
                      {dict.aboutPage.googleReviews}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </aside>

          {/* Quote Form */}
          <div className={styles.formColumn}>
            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <h2 className={styles.formTitle}>
                  {dict.contactPage.formTitle}
                </h2>
                <p className={styles.formSubtitle}>
                  {dict.contactPage.formSubtitle}
                </p>
              </div>
              <Suspense fallback={null}>
                <QuoteForm locale={locale} initialService={initialService} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
