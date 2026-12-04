import Link from "next/link";
import type { Locale } from "@/config/site";
import type { MediaAsset, ServiceDefinition } from "@/content/services";
import { getServicePath } from "@/lib/routes";
import { ServiceVisual } from "./ServiceVisual";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  service: ServiceDefinition;
  locale: Locale;
  actionLabel: string;
  titleOverride?: string;
  descriptionOverride?: string;
  imageOverride?: MediaAsset;
  works?: string[];
  highlights?: string[];
}

export function ServiceCard({
  service,
  locale,
  actionLabel,
  titleOverride,
  descriptionOverride,
  imageOverride,
  works,
  highlights,
}: ServiceCardProps) {
  const content = service.content[locale];
  const href = getServicePath(locale, service.slug);
  const title = titleOverride ?? content.cardTitle ?? content.name;
  const description = descriptionOverride ?? content.shortDescription;
  const workItems = works ?? content.productLines ?? [];
  const highlightItems = highlights ?? content.featuredHighlights ?? [];

  return (
    <article
      className={`${styles.card} ${styles[`strip_${service.accentColor}`]}`}
    >
      <Link href={href} className={styles.cardLink}>
        <div className={styles.visualWrap}>
          <ServiceVisual
            service={service}
            locale={locale}
            variant="card"
            imageOverride={imageOverride}
          />
        </div>
        <div className={styles.body}>
          <div className={styles.titleRow}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className={`bi ${service.icon}`} />
            </span>
            <h3 className={styles.title}>{title}</h3>
          </div>

          {highlightItems.length > 0 && (
            <div className={styles.highlights} aria-label="Featured">
              {highlightItems.map((item) => (
                <span key={item} className={styles.highlightChip}>
                  <i className="bi bi-star-fill" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          )}

          <p className={styles.description}>{description}</p>

          {workItems.length > 0 && (
            <ul className={styles.works}>
              {workItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          <span className={styles.action}>
            <span>{actionLabel}</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
