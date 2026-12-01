import Link from "next/link";
import { SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { getQuotePath } from "@/lib/routes";
import styles from "./FinalCta.module.css";

interface FinalCtaProps {
  locale: Locale;
}

export function FinalCta({ locale }: FinalCtaProps) {
  const dict = getDictionary(locale);

  return (
    <section className={styles.section} aria-labelledby="final-cta-heading">
      <div className="container">
        <div className={styles.box}>
          <div className={styles.content}>
            <span className="eyebrow eyebrow-dark">
              {dict.home.finalCtaEyebrow}
            </span>
            <h2 id="final-cta-heading" className={styles.title}>
              {dict.home.finalCtaTitle}
            </h2>
            <p className={styles.subtitle}>{dict.home.finalCtaSubtitle}</p>
          </div>
          <div className={styles.actions}>
            <Link href={getQuotePath(locale)} className="btn btn-primary">
              {dict.home.finalCtaPrimary}
            </Link>
            <a href={SITE_CONFIG.phone.href} className="btn btn-secondary-dark">
              <i className="bi bi-telephone-fill" aria-hidden="true" />
              <span>
                {dict.home.finalCtaSecondaryPrefix} {SITE_CONFIG.phone.display}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
