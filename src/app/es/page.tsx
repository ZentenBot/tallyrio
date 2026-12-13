import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "TallyRio Español — Calculadoras de Salario Neto USA, Impuestos 1099 y E-Commerce",
  description:
    "Calculadoras financieras 100% gratuitas y privadas en español: salario neto en Estados Unidos (50 estados, W-2 y 401k), impuestos 1099 y LLC, márgenes Amazon FBA / Shopify / Etsy y costos de IA.",
  alternates: {
    canonical: "/es",
    languages: {
      en: "/",
      fr: "/fr",
      es: "/es",
    },
  },
};

const ES_SUITES = [
  {
    href: "/es/salario-us",
    badge: "50 Estados USA",
    category: "Salario USA",
    title: "Calculadora de Salario Neto USA (W-2)",
    desc: "Calcula tu sueldo neto en Estados Unidos después de impuestos federales, estatales, FICA y aportes 401(k).",
    points: ["Mensual, Quincenal y por Hora", "Comparativa California vs Texas vs Florida", "100% Privado en tu navegador"],
  },
  {
    href: "/es/impuestos-usa",
    badge: "W-2 · 1099 · LLC",
    category: "Impuestos USA",
    title: "Impuestos 1099, Freelance y Negocios",
    desc: "Estima tus impuestos federales, Self-Employment Tax (15.3%), pagos trimestrales y ahorro con S-Corp.",
    points: ["Modo W-2, 1099-NEC y LLC S-Corp", "Deducciones de negocio y QBI 20%", "Exportar PDF y CSV en 1 clic"],
  },
  {
    href: "/es/ecommerce",
    badge: "7 Plataformas",
    category: "E-Commerce",
    title: "Margen y Comisiones E-Commerce",
    desc: "Compara comisiones reales, ganancia neta y ROAS de equilibrio en Amazon FBA, Shopify, Etsy y TikTok Shop.",
    points: ["Comparativa Plataforma A vs B", "Modo Precio de Venta Inverso", "Cálculo de ROAS Mínimo"],
  },
  {
    href: "/global/canada",
    badge: "CAD C$",
    category: "Canadá",
    title: "Impuestos Canadá (T4, T4A y T2125)",
    desc: "Calcula tu ingreso neto en Ontario, Quebec, Columbia Británica y Alberta para empleados e independientes.",
    points: ["T4, T4A y T2125 incluidos", "Impuesto federal CRA y provincial", "CPP/QPP automático"],
  },
  {
    href: "/ai-cost",
    badge: "8 Modelos IA",
    category: "Costos IA & SaaS",
    title: "Costo de API IA y ROI",
    desc: "Compara precios mensuales de Gemini 2.5, GPT-4o, Claude 3.7 Sonnet y DeepSeek V3 para tu aplicación.",
    points: ["Tabla comparativa 8 LLM", "Proyección mensual y anual", "ROI Automatización vs Humano"],
  },
  {
    href: "/creator",
    badge: "RPM Nicho",
    category: "Creadores",
    title: "Ingresos de Creadores",
    desc: "Estima tus ingresos de YouTube, Shorts, TikTok, Instagram y Substack con patrocinios y reserva fiscal.",
    points: ["AdSense + Patrocinios", "6 Nichos de alto RPM", "Meta de ingreso inverso"],
  },
];

export default function SpanishHomePage() {
  return (
    <div>
      <section className="border-b border-[#dee2e6] bg-[#eff3f7]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1b809e] ring-1 ring-[#dee2e6]">
              100% Privado en tu Navegador &middot; Cero Envíos al Servidor &middot; Gratis
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl">
              Calculadoras Financieras e Impuestos{" "}
              <span className="border-b-4 border-[#f2690d] pb-0.5 text-[#1b809e]">en Español</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5a6272] sm:text-base">
              Diseñadas para empleados W-2, trabajadores independientes 1099, emprendedores de e-commerce y freelancers hispanohablantes en Estados Unidos (California, Texas, Florida, Nueva York) y Canadá.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-bold">
              <Link href="/es/salario-us" className="rounded-md bg-[#1b809e] px-3.5 py-2 text-white hover:bg-[#18708c] transition">
                🇺🇸 Salario Neto USA
              </Link>
              <Link href="/es/impuestos-usa" className="rounded-md border border-[#dee2e6] bg-white px-3.5 py-2 text-[#2c3e50] hover:border-[#1b809e]">
                🧾 Impuestos 1099 USA
              </Link>
              <Link href="/es/ecommerce" className="rounded-md border border-[#dee2e6] bg-white px-3.5 py-2 text-[#2c3e50] hover:border-[#1b809e]">
                🛒 Margen E-Commerce
              </Link>
              <Link href="/" className="rounded-md border border-[#dee2e6] bg-white px-3.5 py-2 text-[#5a6272] hover:text-[#1b809e]">
                🇬🇧 English Version
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AdSlot slotId="es-home-top" format="horizontal" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ES_SUITES.map((s) => (
            <Link key={s.href} href={s.href} className="sat-card group flex flex-col justify-between p-5 transition hover:border-[#1b809e]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1b809e]">{s.category}</span>
                  <span className="rounded bg-[#eaf4fa] px-2 py-0.5 text-[11px] font-bold text-[#1b809e]">{s.badge}</span>
                </div>
                <h2 className="mt-2.5 text-base font-bold text-[#2c3e50] group-hover:text-[#1b809e]">{s.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6272]">{s.desc}</p>
                <ul className="mt-3.5 space-y-1">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-1.5 text-xs font-medium text-[#2c3e50]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#f2690d]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex items-center gap-1 border-t border-[#eff3f7] pt-3 text-xs font-bold text-[#1b809e] group-hover:text-[#f2690d]">
                Abrir Calculadora <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <section className="sat-card mt-10 p-6">
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#f2690d]" />
            <h2 className="text-base font-bold text-[#2c3e50]">¿Por qué usar TallyRio?</h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#5a6272]">
            Todos los cálculos se ejecutan directamente en tu navegador: tu salario, deducciones 1099 y márgenes de productos nunca se envían a ningún servidor externo. Exporta tus resultados en PDF o CSV gratis y sin registro.
          </p>
        </section>
      </div>
    </div>
  );
}
