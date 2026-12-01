import type { Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { PORTFOLIO_ITEMS } from "@/content/portfolio";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { FinalCta } from "@/components/FinalCta";
import styles from "./PortfolioPageView.module.css";

interface PortfolioPageViewProps {
  locale: Locale;
}

export function PortfolioPageView({ locale }: PortfolioPageViewProps) {
  const dict = getDictionary(locale);

  return (
    <>
      <section className={styles.hero} aria-labelledby="portfolio-heading">
        <div className="container">
          <div className={styles.heroInner}>
            <span className="eyebrow eyebrow-dark">
              {dict.portfolioPage.eyebrow}
            </span>
            <h1 id="portfolio-heading" className={styles.title}>
              {dict.portfolioPage.title}
            </h1>
            <p className={styles.subtitle}>{dict.portfolioPage.subtitle}</p>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className="container">
          <PortfolioGallery locale={locale} items={PORTFOLIO_ITEMS} />
        </div>
      </section>

      <FinalCta locale={locale} />
    </>
  );
}
