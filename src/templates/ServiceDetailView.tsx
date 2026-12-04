import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import {
  getRelatedServices,
  type ServiceDefinition,
} from "@/content/services";
import { getPortfolioItemsByService } from "@/content/portfolio";
import { getQuotePath, getServicePath, localizePath } from "@/lib/routes";
import { ServiceVisual } from "@/components/ServiceVisual";
import styles from "./ServiceDetailView.module.css";

interface ServiceDetailViewProps {
  locale: Locale;
  service: ServiceDefinition;
}

export function ServiceDetailView({ locale, service }: ServiceDetailViewProps) {
  const dict = getDictionary(locale);
  const content = service.content[locale];
  const relatedServices = getRelatedServices(service.slug);
  const servicePortfolio = getPortfolioItemsByService(service.slug);
  const quoteHref = getQuotePath(locale, service.slug);

  return (
    <>
      {/* 1. Breadcrumb, H1, Description & CTA */}
      <section className={styles.hero} aria-labelledby="service-heading">
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href={localizePath(locale, "/")}>
                  {dict.serviceDetail.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={localizePath(locale, "/services")}>
                  {dict.serviceDetail.breadcrumbServices}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className={styles.breadcrumbCurrent}>
                {content.name}
              </li>
            </ol>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className="eyebrow eyebrow-dark">
                <i className={`bi ${service.icon}`} aria-hidden="true" />
                <span>{content.editorialTag}</span>
              </span>
              <h1 id="service-heading" className={styles.title}>
                {content.pageHeadline}
              </h1>
              <p className={styles.intro}>{content.intro}</p>

              {content.featuredHighlights && content.featuredHighlights.length > 0 && (
                <div className={styles.featuredRow} aria-label={dict.serviceDetail.featuredLabel}>
                  {content.featuredHighlights.map((item) => (
                    <span key={item} className={styles.featuredChip}>
                      <i className="bi bi-star-fill" aria-hidden="true" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              )}

              {content.productLines && content.productLines.length > 0 && (
                <div className={styles.productLineBlock}>
                  <p className={styles.productLineLabel}>
                    {content.name}
                  </p>
                  <ul className={styles.productLineList}>
                    {content.productLines.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <ul className={styles.highlights}>
                {content.editorialHighlights.map((item) => (
                  <li key={item} className={styles.highlightChip}>
                    <i className="bi bi-check2-circle" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.heroActions}>
                <Link href={quoteHref} className="btn btn-primary">
                  <span>{content.ctaButton}</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.phone.href}
                  className="btn btn-secondary-dark"
                >
                  <i className="bi bi-telephone-fill" aria-hidden="true" />
                  <span>
                    {dict.serviceDetail.callUsCta} {SITE_CONFIG.phone.display}
                  </span>
                </a>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <ServiceVisual
                service={service}
                locale={locale}
                variant="hero"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Real Photos / Application Gallery (when available) */}
      {(service.galleryImages && service.galleryImages.length > 0) ||
      servicePortfolio.length > 0 ? (
        <section className={styles.gallerySection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>
              {dict.serviceDetail.examplesTitle}
            </h2>
            <div className={styles.galleryGrid}>
              {(service.galleryImages || []).map((img) => (
                <figure key={img.src} className={styles.galleryCard}>
                  <div className={styles.galleryImgWrap}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 400px"
                      className={styles.galleryImg}
                    />
                  </div>
                  {img.caption && (
                    <figcaption className={styles.galleryCaption}>
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
              {servicePortfolio.map((item) => (
                <figure key={item.id} className={styles.galleryCard}>
                  <div className={styles.galleryImgWrap}>
                    <Image
                      src={item.image.src}
                      alt={item.content[locale].alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 400px"
                      className={styles.galleryImg}
                    />
                  </div>
                  <figcaption className={styles.galleryCaption}>
                    <strong>{item.content[locale].title}</strong>
                    {item.content[locale].caption && (
                      <span> — {item.content[locale].caption}</span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {content.productLines && content.productLines.length > 0 ? (
        <section
          className={styles.productsSection}
          aria-labelledby="products-heading"
        >
          <div className="container">
            <div className={styles.productsHeader}>
              <span className="eyebrow">{dict.serviceDetail.productsEyebrow}</span>
              <h2 id="products-heading" className={styles.sectionTitle}>
                {dict.serviceDetail.productsTitle}
              </h2>
              <p className={styles.sectionSubtitle}>
                {dict.serviceDetail.productsSubtitle}
              </p>
            </div>
            <ul className={styles.productGrid}>
              {content.productLines.map((item) => (
                <li key={item} className={styles.productItem}>
                  <i className="bi bi-dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* 3. What to Include in Your Quote Request */}
      <section
        className={styles.checklistSection}
        aria-labelledby="checklist-heading"
      >
        <div className="container">
          <div className={styles.checklistLayout}>
            <div className={styles.checklistIntro}>
              <span className="eyebrow">
                {dict.serviceDetail.checklistEyebrow}
              </span>
              <h2 id="checklist-heading" className={styles.sectionTitle}>
                {dict.serviceDetail.checklistTitle}
              </h2>
              <p className={styles.sectionSubtitle}>
                {dict.serviceDetail.checklistSubtitle}
              </p>
              <p className={styles.quoteNote}>
                <i className="bi bi-info-circle-fill" aria-hidden="true" />
                <span>{content.quoteNote}</span>
              </p>
            </div>

            <div className={styles.checklistCard}>
              <ul className={styles.checklist}>
                {content.quoteChecklist.map((point, index) => (
                  <li key={point} className={styles.checklistItem}>
                    <span className={styles.checkIndex} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Contextual CTA */}
      <section className={styles.ctaSection} aria-labelledby="service-cta-heading">
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaText}>
              <h2 id="service-cta-heading" className={styles.ctaTitle}>
                {content.ctaTitle}
              </h2>
              <p className={styles.ctaDesc}>{content.ctaDescription}</p>
            </div>
            <div className={styles.ctaButtons}>
              <Link href={quoteHref} className="btn btn-primary">
                <span>{content.ctaButton}</span>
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

      {/* 5. Related Services */}
      {relatedServices.length > 0 && (
        <section
          className={styles.relatedSection}
          aria-labelledby="related-heading"
        >
          <div className="container">
            <div className={styles.relatedHeader}>
              <span className="eyebrow">
                {dict.serviceDetail.relatedEyebrow}
              </span>
              <h2 id="related-heading" className={styles.sectionTitle}>
                {dict.serviceDetail.relatedTitle}
              </h2>
            </div>

            <div className={styles.relatedGrid}>
              {relatedServices.map((related) => {
                const relContent = related.content[locale];
                return (
                  <Link
                    key={related.slug}
                    href={getServicePath(locale, related.slug)}
                    className={styles.relatedCard}
                  >
                    <span className={styles.relatedIcon} aria-hidden="true">
                      <i className={`bi ${related.icon}`} />
                    </span>
                    <div className={styles.relatedBody}>
                      <h3 className={styles.relatedTitle}>{relContent.name}</h3>
                      <p className={styles.relatedDesc}>
                        {relContent.shortDescription}
                      </p>
                    </div>
                    <i
                      className={`bi bi-arrow-right ${styles.relatedArrow}`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
