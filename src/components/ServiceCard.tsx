import Link from "next/link";
import type { Locale } from "@/config/site";
import type { ServiceDefinition } from "@/content/services";
import { getServicePath } from "@/lib/routes";
import { ServiceVisual } from "./ServiceVisual";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  service: ServiceDefinition;
  locale: Locale;
  actionLabel: string;
}

export function ServiceCard({
  service,
  locale,
  actionLabel,
}: ServiceCardProps) {
  const content = service.content[locale];
  const href = getServicePath(locale, service.slug);

  return (
    <article
      className={`${styles.card} ${styles[`strip_${service.accentColor}`]}`}
    >
      <Link href={href} className={styles.cardLink}>
        <div className={styles.visualWrap}>
          <ServiceVisual service={service} locale={locale} variant="card" />
        </div>
        <div className={styles.body}>
          <div className={styles.titleRow}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className={`bi ${service.icon}`} />
            </span>
            <h3 className={styles.title}>
              {content.cardTitle ?? content.name}
            </h3>
          </div>
          <p className={styles.description}>{content.shortDescription}</p>
          <span className={styles.action}>
            <span>{actionLabel}</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
