// src/app/kontakt/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import KontaktHero from "@/components/KontaktHero";
import ContactForm from "@/components/ContactForm";
import ContactBooking from "@/components/contact/ContactBooking";
import { ArrowUpRight, Clock, MapPin, Phone, Mail } from "lucide-react";
import MapSection from "@/components/MapSection";
import { BASE_URL } from "@/lib/seo-utils";
import { CONTACT } from "@/lib/site-links";
import WhatsAppButton from "@/components/contact/WhatsAppButton";
import { Section } from "@/components/ui/section";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Kontakt | Alexander Ergart Hausmeister- & Fensterservice in Neuss",
  description:
    "Kontakt zu Alexander Ergart in Neuss. Schreiben Sie uns per Formular oder WhatsApp, rufen Sie an oder buchen Sie ein 15-minütiges Kennenlerngespräch.",
  robots: { index: true, follow: true },
  alternates: { canonical: `${BASE_URL}/kontakt` },
  openGraph: {
    title:
      "Kontakt | Alexander Ergart Hausmeister- & Fensterservice in Neuss",
    description:
      "Schnellanfrage, Terminwahl, Telefon & E-Mail. Leistungen: Hausmeisterservice, Fensterservice, Reparaturen & Wartung, Grundstückspflege, Verwaltung von Immobilien.",
    type: "website",
    url: `${BASE_URL}/kontakt`,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Alexander Ergart Hausmeister- & Fensterservice",
  // Gebietsangabe auf Stadt-/Kreisebene. Die frueher hier eingehaengten
  // 21 Stadtteilnamen kamen aus src/lib/locations.ts, der Datenquelle der
  // entfernten Stadtteilseiten, und sind mit ihr weggefallen.
  areaServed: ["Neuss", "Rhein-Kreis Neuss", "Düsseldorf", "Kaarst", "Dormagen"],
  url: "https://alexander-ergart.de/kontakt", // ggf. anpassen
  email: "mailto:info@ergart.de",
  telephone: "+49 176 668 25 889",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Further Str. 89B",
    postalCode: "41462",
    addressLocality: "Neuss",
    addressCountry: "DE",
  },
  sameAs: [],
  makesOffer: [
    "Hausmeisterservice",
    "Fensterservice / Glasreinigung",
    "Reparaturen & Wartung",
    "Grundstückspflege",
    "Verwaltung von Mietimmobilien",
    "Verwaltung von Eigentumswohnungen",
    "Verwaltung von Apartmentkomplexen",
    "Hotelmanagement (technischer Service)",
    "Verwaltung gewerblicher Immobilien",
    "Verwaltung von Immobilienanlagen",
    "Verwaltung von Immobilien auf Inseln",
    "Eigenheimverwaltung",
    "Hausverwaltung für Ferienunterkünfte",
    "Immobilienmanagement",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:00",
      closes: "16:00",
    },
  ],
};

export default function KontaktPage() {
  return (
    <>
      <KontaktHero />

      <Section surface="muted" spacing="compact">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <section aria-labelledby="direkter-kontakt" className="min-w-0">
            <h2 id="direkter-kontakt" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Direkter Kontakt
            </h2>

            <dl className="mt-4 divide-y divide-border border-y border-border">
              <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-2">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone size={17} className="text-brand-text" aria-hidden="true" />
                  Telefon
                </dt>
                <dd>
                  <a href={CONTACT.phoneHref} className="inline-flex min-h-11 items-center py-2 font-semibold tabular-nums text-foreground underline-offset-4 hover:underline">
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-2">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail size={17} className="text-brand-text" aria-hidden="true" />
                  E-Mail
                </dt>
                <dd>
                  <a href={CONTACT.emailHref} className="inline-flex min-h-11 max-w-full items-center break-words py-2 font-semibold text-foreground underline-offset-4 hover:underline">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-x-3 border-b border-border py-2">
              <WhatsAppButton label="WhatsApp Business" variant="ghost" className="-ml-2 h-11 px-2 font-semibold" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Fotos oder kurze Fragen.{" "}
                <Link href="/datenschutz#whatsapp" className="text-xs underline underline-offset-2 hover:text-foreground">
                  Datenschutz
                </Link>
              </p>
            </div>

            <div className="grid gap-x-6 gap-y-5 pt-5 min-[480px]:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Clock size={16} className="text-muted-foreground" aria-hidden="true" />
                  Öffnungszeiten
                </h3>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm leading-snug">
                  <dt className="text-muted-foreground">Mo–Fr</dt>
                  <dd className="font-medium tabular-nums text-foreground">
                    <span className="block whitespace-nowrap">08:00–12:00 Uhr</span>
                    <span className="block whitespace-nowrap">13:00–16:00 Uhr</span>
                  </dd>
                  <dt className="text-muted-foreground">Sa–So</dt>
                  <dd className="text-muted-foreground">Geschlossen</dd>
                </dl>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <MapPin size={16} className="text-muted-foreground" aria-hidden="true" />
                  Firmenzentrale
                </h3>
                <address className="mt-2 text-sm not-italic leading-snug text-muted-foreground">
                  {CONTACT.address.street}<br />
                  {CONTACT.address.city}
                </address>
                <a
                  href={CONTACT.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-brand-text underline-offset-4 hover:underline"
                >
                  Route planen
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <section id="anfrage" aria-labelledby="anfrage-title" className="min-w-0 scroll-mt-24 md:scroll-mt-36">
            <h2 id="anfrage-title" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Nachricht schreiben
            </h2>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
              Schildern Sie uns Ihr Anliegen. Wir melden uns mit einer Ersteinschätzung oder einem Terminvorschlag.
            </p>
            <div className="mt-5">
              <ContactForm
                compact
                customServices={[
                  "Fensterservice",
                  "Haustürelemente",
                  "Objektreinigung",
                  "Grundstückspflege",
                  "Hausmeisterservice",
                ]}
              />
            </div>
          </section>
        </div>

        <ContactBooking />
      </Section>

      <MapSection />
    </>
  );
}
