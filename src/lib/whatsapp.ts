import { SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";

export interface QuoteMessageInput {
  name: string;
  serviceLabel: string;
  details: string;
  desiredDate?: string;
}

export function buildQuoteWhatsappMessage(
  locale: Locale,
  input: QuoteMessageInput,
): string {
  const dict = getDictionary(locale);
  const lines = [
    dict.whatsapp.quoteIntro,
    `${dict.whatsapp.fieldName}: ${input.name.trim()}`,
    `${dict.whatsapp.fieldService}: ${input.serviceLabel.trim()}`,
    `${dict.whatsapp.fieldDetails}: ${input.details.trim()}`,
  ];

  const trimmedDate = input.desiredDate?.trim();
  if (trimmedDate) {
    lines.push(`${dict.whatsapp.fieldDate}: ${trimmedDate}`);
  }

  return lines.join("\n");
}

export function buildWhatsappUrl(message?: string): string {
  const base = SITE_CONFIG.whatsapp.baseUrl;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildDefaultWhatsappUrl(locale: Locale): string {
  const dict = getDictionary(locale);
  return buildWhatsappUrl(dict.whatsapp.defaultGreeting);
}

export function buildQuoteEmailUrl(
  locale: Locale,
  input: QuoteMessageInput,
): string {
  const dict = getDictionary(locale);
  const body = buildQuoteWhatsappMessage(locale, input);
  const subject = `${dict.whatsapp.quoteIntro} — ${input.serviceLabel.trim()}`;
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `${SITE_CONFIG.email.href}?${params.toString()}`;
}
