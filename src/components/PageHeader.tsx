"use client";

import { useI18n } from "@/context/I18nContext";

interface PageHeaderProps {
  eyebrowEn: string;
  eyebrowFr: string;
  titleEn: string;
  titleFr: string;
  descEn: string;
  descFr: string;
}

export default function PageHeader({
  eyebrowEn,
  eyebrowFr,
  titleEn,
  titleFr,
  descEn,
  descFr,
}: PageHeaderProps) {
  const { lang } = useI18n();
  const isFr = lang === "fr";

  return (
    <div className="mb-6">
      <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
        {isFr ? eyebrowFr : eyebrowEn}
      </span>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
        {isFr ? titleFr : titleEn}
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
        {isFr ? descFr : descEn}
      </p>
    </div>
  );
}
