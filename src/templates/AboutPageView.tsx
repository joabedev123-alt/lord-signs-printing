import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { SERVICES } from "@/content/services";
import { getQuotePath, getServicePath } from "@/lib/routes";
import { FinalCta } from "@/components/FinalCta";
import styles from "./AboutPageView.module.css";

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const dict = getDictionary(locale);

  return (
    <>
      <section className={styles.hero} aria-labelledby="about-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <span className="eyebrow eyebrow-dark">
              {dict.aboutPage.eyebrow}
            </span>
            <h1 id="about-heading" className={styles.title}>
              {dict.aboutPage.title}
            </h1>
            <p className={styles.lead}>{dict.aboutPage.lead}</p>
            <div className={styles.heroActions}>
              <Link href={getQuotePath(locale)} className="btn btn-primary">
                <span>{dict.aboutPage.contactCta}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.phone.href}
                className="btn btn-secondary-dark"
              >
                <i className="bi bi-telephone-fill" aria-hidden="true" />
                <span>{SITE_CONFIG.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyCopy}>
            <h2 className={styles.sectionTitle}>
              {dict.aboutPage.whatWeDoTitle}
            </h2>
            <p className={styles.bodyText}>{dict.aboutPage.whatWeDoBody}</p>

            <div className={styles.productsBlock}>
              <h3 className={styles.productsTitle}>
                {dict.aboutPage.productsTitle}
              </h3>
              <p className={styles.bodyText}>{dict.aboutPage.productsBody}</p>
            </div>

            <ul className={styles.serviceList}>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={getServicePath(locale, service.slug)}
                    className={styles.serviceItem}
                  >
                    <span className={styles.serviceIcon} aria-hidden="true">
                      <i className={`bi ${service.icon}`} />
                    </span>
                    <span className={styles.serviceText}>
                      <strong>{service.content[locale].name}</strong>
                      <span>{service.content[locale].shortDescription}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visualColumn}>
            <figure className={styles.flyerCard}>
              <div className={styles.flyerImgWrap}>
                <Image
                  src="/images/brand/lord-signs-flyer.jpg"
                  alt={dict.hero.promoAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 960px) 100vw, 540px"
                  className={styles.flyerImg}
                />
              </div>
              <figcaption className={styles.flyerCaption}>
                {dict.aboutPage.flyerCaption}
              </figcaption>
            </figure>

            <div className={styles.shopCard}>
              <h2 className={styles.shopTitle}>{dict.aboutPage.visitTitle}</h2>
              <p className={styles.shopSubtitle}>
                {dict.aboutPage.visitSubtitle}
              </p>

              <dl className={styles.detailsList}>
                <div>
                  <dt>{dict.aboutPage.addressLabel}</dt>
                  <dd>{SITE_CONFIG.address.display}</dd>
                </div>
                <div>
                  <dt>{dict.aboutPage.phoneLabel}</dt>
                  <dd>
                    <a
                      href={SITE_CONFIG.phone.href}
                      className={styles.inlineLink}
                    >
                      {SITE_CONFIG.phone.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{dict.aboutPage.hoursLabel}</dt>
                  <dd>{SITE_CONFIG.hours[locale]}</dd>
                </div>
              </dl>

              <div className={styles.shopActions}>
                <a
                  href={SITE_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary-light btn-sm"
                >
                  <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                  <span>{dict.aboutPage.getDirections}</span>
                </a>
                <a
                  href={SITE_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary-light btn-sm"
                >
                  <i className="bi bi-star-fill" aria-hidden="true" />
                  <span>{dict.aboutPage.googleReviews}</span>
                </a>
                <Link
                  href={getQuotePath(locale)}
                  className="btn btn-navy btn-sm"
                >
                  {dict.nav.requestQuote}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta locale={locale} />
    </>
  );
}
