"use client";

import { useI18n } from "@/context/I18nContext";

interface PageHeaderProps {
  eyebrowEn: string;
  eyebrowFr: string;
  eyebrowEs?: string;
  titleEn: string;
  titleFr: string;
  titleEs?: string;
  descEn: string;
  descFr: string;
  descEs?: string;
}

export default function PageHeader({
  eyebrowEn,
  eyebrowFr,
  eyebrowEs,
  titleEn,
  titleFr,
  titleEs,
  descEn,
  descFr,
  descEs,
}: PageHeaderProps) {
  const { lang } = useI18n();
  const eyebrow = lang === "fr" ? eyebrowFr : lang === "es" && eyebrowEs ? eyebrowEs : eyebrowEn;
  const title = lang === "fr" ? titleFr : lang === "es" && titleEs ? titleEs : titleEn;
  const desc = lang === "fr" ? descFr : lang === "es" && descEs ? descEs : descEn;

  return (
    <div className="mb-6">
      <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
        {eyebrow}
      </span>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
        {desc}
      </p>
    </div>
  );
}
