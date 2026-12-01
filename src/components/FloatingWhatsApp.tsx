import type { Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { buildDefaultWhatsappUrl } from "@/lib/whatsapp";
import styles from "./FloatingWhatsApp.module.css";

interface FloatingWhatsAppProps {
  locale: Locale;
}

export function FloatingWhatsApp({ locale }: FloatingWhatsAppProps) {
  const dict = getDictionary(locale);
  const href = buildDefaultWhatsappUrl(locale);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floating}
      aria-label={dict.whatsapp.floatingLabel}
    >
      <i className="bi bi-whatsapp" aria-hidden="true" />
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
