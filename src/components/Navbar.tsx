"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, Globe, ShieldCheck, Home } from "lucide-react";
import { useI18n, type Lang } from "@/context/I18nContext";

const LOCALE_ROUTE_GROUPS: Array<Record<Lang, string>> = [
  { en: "/", fr: "/fr", es: "/es" },
  { en: "/us-salary", fr: "/fr/salaire-us", es: "/es/salario-us" },
  { en: "/tax", fr: "/tax", es: "/es/impuestos-usa" },
  { en: "/ecommerce", fr: "/fr/ecommerce", es: "/es/ecommerce" },
  { en: "/global/canada", fr: "/fr/impot-canada", es: "/global/canada" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  const handleLanguageChange = (next: Lang) => {
    setLang(next);
    const normalized = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    const match = LOCALE_ROUTE_GROUPS.find((g) => Object.values(g).includes(normalized));
    if (match && match[next] !== normalized) {
      router.push(match[next]);
    }
  };

  const homeHref = lang === "fr" ? "/fr" : lang === "es" ? "/es" : "/";

  const navLinks = [
    {
      href: lang === "fr" ? "/fr/salaire-us" : lang === "es" ? "/es/salario-us" : "/us-salary",
      label: lang === "fr" ? "Salaire US" : lang === "es" ? "Salario USA" : "US Salary",
    },
    {
      href: lang === "es" ? "/es/impuestos-usa" : "/tax",
      label: t("cat_tax"),
    },
    { href: "/global/uk", label: t("nav_global") },
    {
      href: lang === "fr" ? "/fr/ecommerce" : lang === "es" ? "/es/ecommerce" : "/ecommerce",
      label: t("cat_ecommerce"),
    },
    { href: "/green", label: t("cat_green") },
    { href: "/ai-cost", label: t("cat_ai") },
    { href: "/creator", label: t("cat_creator") },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className="no-print sticky top-0 z-40 h-14 bg-[#262b32] text-white shadow-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Desktop Links */}
        <div className="flex items-center gap-6">
          <Link href={homeHref} className="flex items-center gap-2 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#1b809e] text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="4" y="3" width="16" height="18" rx="3" />
                <path d="M8 7h8" stroke="#f2690d" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M8 12h2M12 12h4M8 16h2M12 16h4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight">
              <span className="text-[#219bc0]">tally</span>
              <span className="text-[#f2690d]">rio</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/global/uk" && pathname.startsWith("/global")) ||
                (item.href !== "/global/uk" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded px-2.5 py-1.5 text-[13px] font-medium transition ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-200 hover:text-[#f2690d]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: EN / FR Switcher + Privacy Pill + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <div
            className="inline-flex items-center rounded border border-white/15 bg-[#1c242d] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => handleLanguageChange("en")}
              className={`rounded-sm px-2 py-0.5 transition ${
                lang === "en" ? "bg-[#1b809e] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange("fr")}
              className={`rounded-sm px-2 py-0.5 transition ${
                lang === "fr" ? "bg-[#f2690d] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange("es")}
              className={`rounded-sm px-2 py-0.5 transition ${
                lang === "es" ? "bg-[#f2690d] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              ES
            </button>
          </div>

          <span className="hidden items-center gap-1 rounded border border-[#1b809e]/40 bg-[#1b809e]/15 px-2.5 py-1 text-[11px] font-medium text-[#7dd3e8] xl:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-[#219bc0]" />
            {t("privacyBadge")}
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="rounded border border-[#219bc0]/50 p-1.5 text-[#219bc0] hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#1c242d] px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href={lang === "fr" ? "/fr" : lang === "es" ? "/es" : "/"}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 rounded px-3 py-2 text-sm font-bold transition ${
                pathname === "/" || pathname === "/fr" || pathname === "/es"
                  ? "bg-[#1b809e] text-white"
                  : "bg-white/5 text-white hover:bg-white/10 hover:text-[#f2690d]"
              }`}
            >
              <Home className="h-4 w-4 text-[#f2690d]" />
              {lang === "fr" ? "Accueil (Home)" : lang === "es" ? "Inicio (Home)" : "Home"}
            </Link>
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-[#f2690d]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap gap-3 border-t border-white/10 px-3 pt-2 text-xs text-slate-300">
              <Link href="/global/uk" onClick={() => setOpen(false)}>🇬🇧 UK Tax</Link>
              <Link href="/global/canada" onClick={() => setOpen(false)}>🇨🇦 Canada / Québec</Link>
              <Link href="/global/australia" onClick={() => setOpen(false)}>🇦🇺 Australia</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
