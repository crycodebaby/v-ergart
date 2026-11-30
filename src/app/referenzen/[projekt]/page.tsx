import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { Section } from "@/components/ui/section";
import { PROJEKTE } from "@/lib/referenzen-data";
import { generateSEOMetadata } from "@/lib/seo-utils";

type ProjektPageProps = { params: { projekt: string } };

export function generateStaticParams() {
  return PROJEKTE.map(({ slug }) => ({ projekt: slug }));
}

export function generateMetadata({ params }: ProjektPageProps): Metadata {
  const mappe = PROJEKTE.find(({ slug }) => slug === params.projekt);
  if (!mappe) return {};

  return generateSEOMetadata({
    title: `${mappe.title} | Referenzen`,
    description: `Referenzbilder zu ${mappe.title} von Alexander Ergart aus Neuss und Umgebung.`,
    path: `/referenzen/${mappe.slug}`,
    image: { url: mappe.bilder[0].src, alt: mappe.bilder[0].title },
  });
}

export default function ProjektPage({ params }: ProjektPageProps) {
  const mappe = PROJEKTE.find(({ slug }) => slug === params.projekt);
  if (!mappe) notFound();

  return (
    <Section width="wide" aria-label={mappe.title} className="py-9 md:py-12">
      <Link href="/referenzen" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-text hover:underline">
        <ArrowLeft size={17} aria-hidden="true" />
        Alle Referenzen
      </Link>
      <h1 className="mb-7 mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{mappe.title}</h1>
      <PortfolioGallery bilder={mappe.bilder} />
    </Section>
  );
}
