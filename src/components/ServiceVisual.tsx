import Image from "next/image";
import type { Locale } from "@/config/site";
import type { MediaAsset, ServiceDefinition } from "@/content/services";
import styles from "./ServiceVisual.module.css";

interface ServiceVisualProps {
  service: ServiceDefinition;
  locale: Locale;
  variant?: "card" | "hero";
  priority?: boolean;
  imageOverride?: MediaAsset;
}

export function ServiceVisual({
  service,
  locale,
  variant = "card",
  priority = false,
  imageOverride,
}: ServiceVisualProps) {
  const content = service.content[locale];
  const asset =
    imageOverride ||
    (variant === "hero" ? service.heroImage || service.cardImage : service.cardImage);

  if (asset) {
    return (
      <div
        className={`${styles.mediaFrame} ${
          variant === "hero" ? styles.heroFrame : styles.cardFrame
        }`}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={
            variant === "hero"
              ? "(max-width: 1024px) 100vw, 560px"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          }
          className={styles.photo}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.typoFrame} ${
        variant === "hero" ? styles.heroFrame : styles.cardFrame
      } ${styles[`accent_${service.accentColor}`]}`}
      aria-hidden="true"
    >
      <div className={styles.gridOverlay} />
      <div className={styles.topRow}>
        <span className={styles.tag}>{content.editorialTag}</span>
        <span className={styles.cmyDots}>
          <span className={styles.dotC} />
          <span className={styles.dotM} />
          <span className={styles.dotY} />
        </span>
      </div>

      <div className={styles.centerPiece}>
        <span className={styles.iconBadge}>
          <i className={`bi ${service.icon}`} />
        </span>
        <span className={styles.displayTitle}>{content.name}</span>
      </div>

      <div className={styles.bottomRow}>
        <span className={styles.cityStamp}>NEWARK, NJ</span>
        <span className={styles.brandStamp}>LORD SIGNS &amp; PRINTING</span>
      </div>
    </div>
  );
}
