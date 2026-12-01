"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import {
  SERVICES,
  getServiceBySlug,
  type ServiceSlug,
} from "@/content/services";
import type { PortfolioItem } from "@/content/portfolio";
import { getQuotePath, localizePath } from "@/lib/routes";
import styles from "./PortfolioGallery.module.css";

interface PortfolioGalleryProps {
  locale: Locale;
  items: PortfolioItem[];
}

export function PortfolioGallery({ locale, items }: PortfolioGalleryProps) {
  const dict = getDictionary(locale);
  const [activeCategory, setActiveCategory] = useState<ServiceSlug | "all">(
    "all",
  );

  const presentCategories = useMemo(() => {
    const slugs = new Set(items.map((item) => item.serviceSlug));
    return SERVICES.filter((service) => slugs.has(service.slug));
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((item) => item.serviceSlug === activeCategory);
  }, [items, activeCategory]);

  if (items.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon} aria-hidden="true">
          <i className="bi bi-images" />
        </div>
        <h2 className={styles.emptyTitle}>{dict.portfolioPage.emptyTitle}</h2>
        <p className={styles.emptyBody}>{dict.portfolioPage.emptyBody}</p>
        <div className={styles.emptyActions}>
          <Link href={getQuotePath(locale)} className="btn btn-primary">
            {dict.portfolioPage.emptyPrimaryCta}
          </Link>
          <Link
            href={localizePath(locale, "/services")}
            className="btn btn-secondary-light"
          >
            {dict.portfolioPage.emptySecondaryCta}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {presentCategories.length > 1 && (
        <div
          className={styles.filters}
          role="group"
          aria-label={dict.portfolioPage.filterLabel}
        >
          <button
            type="button"
            className={`${styles.filterBtn} ${
              activeCategory === "all" ? styles.filterBtnActive : ""
            }`}
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          >
            {dict.portfolioPage.filterAll}
          </button>
          {presentCategories.map((service) => (
            <button
              key={service.slug}
              type="button"
              className={`${styles.filterBtn} ${
                activeCategory === service.slug ? styles.filterBtnActive : ""
              }`}
              aria-pressed={activeCategory === service.slug}
              onClick={() => setActiveCategory(service.slug)}
            >
              <i className={`bi ${service.icon}`} aria-hidden="true" />
              <span>{service.content[locale].name}</span>
            </button>
          ))}
        </div>
      )}

      <div className={styles.grid}>
        {filteredItems.map((item) => {
          const service = getServiceBySlug(item.serviceSlug);
          const itemContent = item.content[locale];
          return (
            <figure key={item.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={item.image.src}
                  alt={itemContent.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                  className={styles.image}
                />
              </div>
              <figcaption className={styles.captionBox}>
                {service && (
                  <span className={styles.categoryBadge}>
                    <i className={`bi ${service.icon}`} aria-hidden="true" />
                    <span>{service.content[locale].name}</span>
                  </span>
                )}
                <h3 className={styles.itemTitle}>{itemContent.title}</h3>
                {itemContent.caption && (
                  <p className={styles.itemCaption}>{itemContent.caption}</p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
