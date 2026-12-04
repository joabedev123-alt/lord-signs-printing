import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { SERVICES, getServiceBySlug } from "@/content/services";
import {
  getFeaturedPortfolioItems,
  hasPortfolioItems,
} from "@/content/portfolio";
import { getQuotePath, getServicePath, localizePath } from "@/lib/routes";
import { ServiceCard } from "@/components/ServiceCard";
import { FinalCta } from "@/components/FinalCta";
import styles from "./HomePageView.module.css";

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const dict = getDictionary(locale);
  const featuredWork = getFeaturedPortfolioItems(4);
  const showPortfolioLink = hasPortfolioItems();

  return (
    <>
      {/* 1. Hero */}
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <span className="eyebrow eyebrow-dark">
              <i className="bi bi-geo-alt-fill" aria-hidden="true" />
              <span>{dict.hero.eyebrow}</span>
            </span>

            <h1 id="hero-heading" className={styles.heroTitle}>
              {dict.hero.headline}
            </h1>

            <p className={styles.heroLead}>{dict.hero.subheadline}</p>

            <div className={styles.heroActions}>
              <Link href={getQuotePath(locale)} className="btn btn-primary">
                <span>{dict.hero.primaryCta}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
              <Link
                href={localizePath(locale, "/services")}
                className="btn btn-secondary-dark"
              >
                {dict.hero.secondaryCta}
              </Link>
            </div>

            <dl className={styles.heroMeta}>
              <div className={styles.heroMetaItem}>
                <dt>{dict.hero.locationLabel}</dt>
                <dd>{SITE_CONFIG.address.display}</dd>
              </div>
              <div className={styles.heroMetaItem}>
                <dt>{dict.hero.hoursLabel}</dt>
                <dd>{SITE_CONFIG.hours[locale]}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualHeader}>
                <span className={styles.visualBadge}>
                  {SITE_CONFIG.tagline[locale]}
                </span>
                <span className={styles.cmyTrack} aria-hidden="true">
                  <span className={styles.trackC} />
                  <span className={styles.trackM} />
                  <span className={styles.trackY} />
                </span>
              </div>
              <div className={styles.flyerFrame}>
                <Image
                  src="/images/brand/lord-signs-flyer.jpg"
                  alt={dict.hero.promoAlt}
                  width={1600}
                  height={1114}
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className={styles.flyerImage}
                />
              </div>
              <div className={styles.visualFooter}>
                <span className={styles.visualChip}>
                  <i className={`bi ${SERVICES[0].icon}`} aria-hidden="true" />
                  <span>{SERVICES[0].content[locale].name}</span>
                </span>
                <span className={styles.visualChip}>
                  <i className={`bi ${SERVICES[1].icon}`} aria-hidden="true" />
                  <span>{SERVICES[1].content[locale].name}</span>
                </span>
                <span className={styles.visualChip}>
                  <i className={`bi ${SERVICES[4].icon}`} aria-hidden="true" />
                  <span>{SERVICES[4].content[locale].name}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Spotlight: Magnet Signs & Truck Door Signs */}
      <section
        className={styles.spotlightSection}
        aria-labelledby="spotlight-heading"
      >
        <div className={`container ${styles.spotlightInner}`}>
          <div className={styles.spotlightCopy}>
            <span className="eyebrow">{dict.home.spotlightEyebrow}</span>
            <h2 id="spotlight-heading" className={styles.spotlightTitle}>
              {dict.home.spotlightTitle}
            </h2>
            <p className={styles.spotlightBody}>{dict.home.spotlightBody}</p>
            <div className={styles.spotlightActions}>
              <Link
                href={getQuotePath(locale, "vehicle-graphics")}
                className="btn btn-primary"
              >
                <span>{dict.home.spotlightPrimary}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
              <Link
                href={getServicePath(locale, "vehicle-graphics")}
                className="btn btn-secondary-light"
              >
                {dict.home.spotlightSecondary}
              </Link>
            </div>
          </div>
          <div className={styles.spotlightVisual}>
            <Image
              src="/images/services/vehicle-graphics/vehicle-hero.jpg"
              alt={dict.home.spotlightTitle}
              width={1493}
              height={1054}
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 520px"
              className={styles.spotlightImage}
            />
          </div>
        </div>
      </section>

      {/* 3. Service Categories */}
      <section
        className={styles.servicesSection}
        aria-labelledby="services-heading"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">{dict.home.servicesEyebrow}</span>
            <h2 id="services-heading" className={styles.sectionTitle}>
              {dict.home.servicesTitle}
            </h2>
            <p className={styles.sectionSubtitle}>
              {dict.home.servicesSubtitle}
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                locale={locale}
                actionLabel={dict.home.exploreService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Work */}
      <section className={styles.workSection} aria-labelledby="work-heading">
        <div className="container">
          <div className={styles.workHeaderRow}>
            <div className={styles.sectionHeader}>
              <span className="eyebrow">{dict.home.workEyebrow}</span>
              <h2 id="work-heading" className={styles.sectionTitle}>
                {dict.home.workTitle}
              </h2>
              <p className={styles.sectionSubtitle}>{dict.home.workSubtitle}</p>
            </div>

            {showPortfolioLink && (
              <Link
                href={localizePath(locale, "/portfolio")}
                className="btn btn-secondary-light"
              >
                <span>{dict.home.viewOurWork}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            )}
          </div>

          {featuredWork.length > 0 ? (
            <div className={styles.workGrid}>
              {featuredWork.map((item) => {
                const service = getServiceBySlug(item.serviceSlug);
                const itemContent = item.content[locale];
                return (
                  <figure key={item.id} className={styles.workCard}>
                    <div className={styles.workImageWrap}>
                      <Image
                        src={item.image.src}
                        alt={itemContent.alt}
                        width={item.image.width}
                        height={item.image.height}
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 290px"
                        className={styles.workImage}
                      />
                    </div>
                    <figcaption className={styles.workCaption}>
                      {service && (
                        <span className={styles.workCategory}>
                          {service.content[locale].name}
                        </span>
                      )}
                      <h3 className={styles.workItemTitle}>
                        {itemContent.title}
                      </h3>
                      {itemContent.caption && (
                        <p className={styles.workItemDesc}>
                          {itemContent.caption}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ) : (
            <div className={styles.workEditorialPanel}>
              <div className={styles.workEditorialCopy}>
                <h3 className={styles.workEditorialTitle}>
                  {dict.home.workPendingTitle}
                </h3>
                <p className={styles.workEditorialBody}>
                  {dict.home.workPendingBody}
                </p>
                <div className={styles.workEditorialActions}>
                  <Link href={getQuotePath(locale)} className="btn btn-navy">
                    <span>{dict.home.workPendingCta}</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className={styles.workEditorialVisual}>
                <Image
                  src="/images/brand/lord-signs-flyer.jpg"
                  alt={dict.hero.promoAlt}
                  width={1600}
                  height={1114}
                  loading="lazy"
                  sizes="(max-width: 900px) 100vw, 520px"
                  className={styles.workEditorialImg}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. How to Request a Quote */}
      <section className={styles.stepsSection} aria-labelledby="steps-heading">
        <div className="cmy-bar" aria-hidden="true" />
        <div className={`container ${styles.stepsInner}`}>
          <div className={styles.stepsHeader}>
            <span className="eyebrow eyebrow-dark">
              {dict.home.stepsEyebrow}
            </span>
            <h2 id="steps-heading" className={styles.stepsTitle}>
              {dict.home.stepsTitle}
            </h2>
            <p className={styles.stepsSubtitle}>{dict.home.stepsSubtitle}</p>
          </div>

          <ol className={styles.stepsGrid}>
            {dict.home.steps.map((step) => (
              <li key={step.number} className={styles.stepCard}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {step.number}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Final CTA */}
      <FinalCta locale={locale} />
    </>
  );
}
