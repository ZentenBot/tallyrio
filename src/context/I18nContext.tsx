"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "fr" | "es";

const DICT: Record<Lang, Record<string, string>> = {
  en: {
    tagline: "Smart US & Global Calculators",
    privacyBadge: "100% Client-Side Private",
    heroBadge: "100% Client-Side Private · Zero Server Uploads · Free Forever",
    heroTitle1: "Smart US & Global Calculators for",
    heroTitleAccent: "Modern Money",
    heroSub:
      "Instant side-by-side comparisons, live charts, reverse goal planning, and 1-click PDF/CSV exports across US, UK, Canada & Australia taxes, e-commerce margins, EV & solar ROI, AI API costs, and creator earnings.",
    searchPlaceholder:
      "Search calculators (e.g., 1099 tax, UK, Canada, Australia, Amazon FBA, Solar, GPT-4o)...",
    allSuites: "All Suites",
    launchCalc: "Launch Calculator",
    globalHubsEyebrow: "Tier-1 Global Tax & Take-Home Hubs",
    globalHubsTitle: "US, UK, Canada & Australia Freelance Tax Calculators",
    usStatesEyebrow: "State-Specific Engines",
    usStatesTitle: "Popular US State 1099 & Take-Home Tax Calculators",
    viewAllStates: "View All 50 States →",
    cat_tax: "US Tax & Freelance",
    cat_ecommerce: "E-Commerce & Fees",
    cat_green: "EV & Solar ROI",
    cat_ai: "AI & SaaS Cost",
    cat_creator: "Creator Earnings",
    nav_global: "UK / CA / AU",
    footer_suites: "Calculator Suites",
    footer_global: "Global Tax Hubs",
    footer_legal: "Company & Legal",
    about: "About TallyRio",
    privacy: "Privacy Policy",
    terms: "Terms & Disclaimer",
    contact: "Contact Us",
  },
  fr: {
    tagline: "Calculateurs Financiers & Business",
    privacyBadge: "100% Privé dans le Navigateur",
    heroBadge: "100% Privé · Aucun Envoi Serveur · Gratuit à Vie",
    heroTitle1: "Calculateurs Intelligents pour",
    heroTitleAccent: "Vos Finances",
    heroSub:
      "Comparaisons côte à côte instantanées, graphiques en direct, mode objectif inversé et export PDF/CSV en 1 clic : impôts (US, UK, Canada/Québec, Australie), e-commerce, solaire/VE, coûts IA et revenus créateurs.",
    searchPlaceholder:
      "Rechercher un calculateur (ex: impôt Canada, Québec, UK, Amazon FBA, Solaire, IA)...",
    allSuites: "Toutes les Suites",
    launchCalc: "Ouvrir le Calculateur",
    globalHubsEyebrow: "Hubs Fiscaux Internationaux",
    globalHubsTitle: "Calculateurs d'Impôts Freelance : US, UK, Canada & Australie",
    usStatesEyebrow: "Moteurs par État US",
    usStatesTitle: "Calculateurs d'Impôts 1099 par État Américain",
    viewAllStates: "Voir les 50 États →",
    cat_tax: "Impôts US 1099",
    cat_ecommerce: "E-Commerce & Frais",
    cat_green: "VE & Solaire ROI",
    cat_ai: "Coût API IA",
    cat_creator: "Revenus Créateurs",
    nav_global: "UK / CA / AU",
    footer_suites: "Suites de Calcul",
    footer_global: "Hubs Internationaux",
    footer_legal: "Société & Mentions",
    about: "À propos de TallyRio",
    privacy: "Politique de Confidentialité",
    terms: "Conditions & Avis",
    contact: "Nous Contacter",
  },
  es: {
    tagline: "Calculadoras Financieras y Fiscales",
    privacyBadge: "100% Privado en tu Navegador",
    heroBadge: "100% Privado · Sin Subir Datos · Gratis para Siempre",
    heroTitle1: "Calculadoras Inteligentes para",
    heroTitleAccent: "Tu Dinero",
    heroSub:
      "Comparaciones lado a lado, gráficos en vivo, modo inverso y exportación PDF/CSV en 1 clic: salario neto e impuestos en USA (50 estados), UK, Canadá, Australia, e-commerce, energía solar/VE y costos de IA.",
    searchPlaceholder:
      "Buscar calculadoras (ej. salario USA, impuestos 1099, California, Texas, Amazon FBA)...",
    allSuites: "Todas las Suites",
    launchCalc: "Abrir Calculadora",
    globalHubsEyebrow: "Hubs Fiscales Internacionales",
    globalHubsTitle: "Calculadoras de Impuestos: USA, UK, Canadá y Australia",
    usStatesEyebrow: "Calculadoras por Estado de USA",
    usStatesTitle: "Impuestos 1099 y Salario Neto por Estado en USA",
    viewAllStates: "Ver los 50 Estados →",
    cat_tax: "Impuestos USA",
    cat_ecommerce: "E-Commerce",
    cat_green: "VE y Solar",
    cat_ai: "Costo IA",
    cat_creator: "Creadores",
    nav_global: "UK / CA / AU",
    footer_suites: "Calculadoras",
    footer_global: "Hubs Globales",
    footer_legal: "Empresa y Legal",
    about: "Acerca de TallyRio",
    privacy: "Política de Privacidad",
    terms: "Términos y Aviso",
    contact: "Contacto",
  },
};

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => {},
  t: (k) => DICT.en[k] || k,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const path = window.location.pathname;
      if (path === "/es" || path.startsWith("/es/")) {
        setLangState("es");
        document.documentElement.lang = "es";
        window.localStorage.setItem("tallyrio_lang", "es");
        return;
      }
      if (path === "/fr" || path.startsWith("/fr/")) {
        setLangState("fr");
        document.documentElement.lang = "fr";
        window.localStorage.setItem("tallyrio_lang", "fr");
        return;
      }
      const saved = window.localStorage.getItem("tallyrio_lang");
      if (saved === "fr" || saved === "en" || saved === "es") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("tallyrio_lang", next);
      document.documentElement.lang = next;
    } catch {
      // ignore
    }
  };

  const t = (key: string) => DICT[lang][key] || DICT.en[key] || key;

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
