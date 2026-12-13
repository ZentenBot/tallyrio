import type { Metadata } from "next";
import HomeHub from "@/components/HomeHub";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/fr",
      es: "/es",
    },
  },
};

export default function HomePage() {
  return <HomeHub />;
}
