"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import {
  SERVICES,
  getServiceBySlug,
  isValidServiceSlug,
  type ServiceSlug,
} from "@/content/services";
import {
  buildQuoteEmailUrl,
  buildQuoteWhatsappMessage,
  buildWhatsappUrl,
} from "@/lib/whatsapp";
import styles from "./QuoteForm.module.css";

interface QuoteFormProps {
  locale: Locale;
  initialService?: ServiceSlug | "";
}

interface FormErrors {
  name?: string;
  service?: string;
  details?: string;
}

type SendChannel = "whatsapp" | "email";

export function QuoteForm({ locale, initialService = "" }: QuoteFormProps) {
  const dict = getDictionary(locale);
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [service, setService] = useState<ServiceSlug | "">(initialService);
  const [details, setDetails] = useState("");
  const [desiredDate, setDesiredDate] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<SendChannel | null>(
    null,
  );

  useEffect(() => {
    const queryService = searchParams?.get("service") || "";
    if (isValidServiceSlug(queryService)) {
      setService(queryService);
    }
  }, [searchParams]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = dict.contactPage.errors.nameRequired;
    }
    if (!service || !isValidServiceSlug(service)) {
      nextErrors.service = dict.contactPage.errors.serviceRequired;
    }
    if (!details.trim()) {
      nextErrors.details = dict.contactPage.errors.detailsRequired;
    }
    return nextErrors;
  };

  const sendQuote = (channel: SendChannel) => {
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      setSubmittedChannel(null);
      const firstInvalidId = nextErrors.name
        ? "quote-name"
        : nextErrors.service
          ? "quote-service"
          : "quote-details";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const selectedService = getServiceBySlug(service);
    const serviceLabel = selectedService
      ? selectedService.content[locale].name
      : service;

    const payload = {
      name,
      serviceLabel,
      details,
      desiredDate,
    };

    const url =
      channel === "whatsapp"
        ? buildWhatsappUrl(buildQuoteWhatsappMessage(locale, payload))
        : buildQuoteEmailUrl(locale, payload);

    setSubmittedUrl(url);
    setSubmittedChannel(channel);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendQuote("whatsapp");
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={styles.form}
      aria-describedby={hasErrors ? "quote-error-summary" : undefined}
    >
      {hasErrors && (
        <div
          id="quote-error-summary"
          className={styles.errorBanner}
          role="alert"
        >
          <i className="bi bi-exclamation-circle-fill" aria-hidden="true" />
          <span>{dict.contactPage.errors.summaryTitle}</span>
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor="quote-name" className={styles.label}>
          {dict.contactPage.nameLabel}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="quote-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (errors.name) {
              setErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          placeholder={dict.contactPage.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "quote-name-error" : undefined}
          className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
        />
        {errors.name && (
          <p id="quote-name-error" className={styles.errorText} role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="quote-service" className={styles.label}>
          {dict.contactPage.serviceLabel}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <select
          id="quote-service"
          name="service"
          required
          value={service}
          onChange={(event) => {
            const val = event.target.value;
            setService(isValidServiceSlug(val) ? val : "");
            if (errors.service) {
              setErrors((prev) => ({ ...prev, service: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "quote-service-error" : undefined}
          className={`${styles.input} ${styles.select} ${
            errors.service ? styles.inputError : ""
          }`}
        >
          <option value="">{dict.contactPage.servicePlaceholder}</option>
          {SERVICES.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.content[locale].name}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="quote-service-error" className={styles.errorText} role="alert">
            {errors.service}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="quote-details" className={styles.label}>
          {dict.contactPage.detailsLabel}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="quote-details"
          name="details"
          rows={5}
          required
          value={details}
          onChange={(event) => {
            setDetails(event.target.value);
            if (errors.details) {
              setErrors((prev) => ({ ...prev, details: undefined }));
            }
          }}
          placeholder={dict.contactPage.detailsPlaceholder}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "quote-details-error" : undefined}
          className={`${styles.input} ${styles.textarea} ${
            errors.details ? styles.inputError : ""
          }`}
        />
        {errors.details && (
          <p id="quote-details-error" className={styles.errorText} role="alert">
            {errors.details}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="quote-date" className={styles.label}>
          {dict.contactPage.dateLabel}{" "}
          <span className={styles.optional}>
            ({dict.contactPage.dateOptional})
          </span>
        </label>
        <input
          id="quote-date"
          name="desiredDate"
          type="date"
          value={desiredDate}
          onChange={(event) => setDesiredDate(event.target.value)}
          className={styles.input}
        />
      </div>

      <fieldset className={styles.sendMethod}>
        <legend className={styles.sendMethodLabel}>
          {dict.contactPage.sendMethodLabel}
        </legend>
        <div className={styles.sendActions}>
          <button
            type="button"
            className={`btn btn-primary ${styles.submitBtn}`}
            onClick={() => sendQuote("whatsapp")}
          >
            <i className="bi bi-whatsapp" aria-hidden="true" />
            <span>{dict.contactPage.submitWhatsapp}</span>
          </button>
          <button
            type="button"
            className={`btn btn-navy ${styles.submitBtn}`}
            onClick={() => sendQuote("email")}
          >
            <i className="bi bi-envelope-fill" aria-hidden="true" />
            <span>{dict.contactPage.submitEmail}</span>
          </button>
        </div>
      </fieldset>

      <p className={styles.helperNote}>{dict.contactPage.confirmationNote}</p>

      {submittedUrl && (
        <div className={styles.successBox} role="status" aria-live="polite">
          <p>{dict.contactPage.openedNotice}</p>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-navy btn-sm"
          >
            <i
              className={`bi ${
                submittedChannel === "email"
                  ? "bi-envelope-fill"
                  : "bi-whatsapp"
              }`}
              aria-hidden="true"
            />
            <span>
              {submittedChannel === "email"
                ? dict.contactPage.openEmailFallback
                : dict.contactPage.openWhatsappFallback}
            </span>
          </a>
        </div>
      )}
    </form>
  );
}
