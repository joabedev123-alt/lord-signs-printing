"use client";

import { useEffect } from "react";

interface HtmlLangSyncProps {
  lang: string;
}

export function HtmlLangSync({ lang }: HtmlLangSyncProps) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous || "en-US";
    };
  }, [lang]);

  return null;
}
