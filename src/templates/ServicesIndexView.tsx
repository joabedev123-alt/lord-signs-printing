import Link from "next/link";
import type { Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { SERVICES } from "@/content/services";
import { getQuotePath } from "@/lib/routes";
import { ServiceCard } from "@/components/ServiceCard";
import { FinalCta } from "@/components/FinalCta";
import styles from "./ServicesIndexView.module.css";

interface ServicesIndexViewProps {
  locale: Locale;
}

export function ServicesIndexView({ locale }: ServicesIndexViewProps) {
  const dict = getDictionary(locale);

  return (
    <>
      <section className={styles.hero} aria-labelledby="services-page-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <span className="eyebrow eyebrow-dark">
              {dict.servicesPage.eyebrow}
            </span>
            <h1 id="services-page-heading" className={styles.title}>
              {dict.servicesPage.title}
            </h1>
            <p className={styles.subtitle}>{dict.servicesPage.subtitle}</p>
            <div className={styles.heroActions}>
              <Link href={getQuotePath(locale)} className="btn btn-primary">
                <span>{dict.servicesPage.quoteAction}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.catalogSection}>
        <div className="container">
          <div className={styles.grid}>
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                locale={locale}
                actionLabel={dict.servicesPage.cardAction}
              />
            ))}
          </div>
        </div>
      </section>

      <FinalCta locale={locale} />
    </>
  );
}
