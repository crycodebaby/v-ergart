import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import PartnerBrandSpotlight from "@/components/PartnerBrandSpotlight";
import CTA from "@/components/CTA";
import { Section } from "@/components/ui/section";
import winterStyles from "@/components/winter/WinterDecorations.module.css";
import { PROJEKTE, WEITERE_REFERENZEN } from "@/lib/referenzen-data";
import { generateSEOMetadata } from "@/lib/seo-utils";

export const metadata = generateSEOMetadata({
  title: "Referenzen und Projekte | Alexander Ergart",
  description: "Projektmappen zu Fenstermontage, Renovierung und Bodenverlegung. Entdecken Sie Referenzbilder von Alexander Ergart aus Neuss und Umgebung.",
  path: "/referenzen",
  image: {
    url: "/bilder_ordner/referenzen/fensterelement-montage-hochheben-präziser-einbau.webp",
    alt: "Montage eines großformatigen Fensterelements",
  },
});

export default function ReferenzenPage() {
  return (
    <>
      <Section aria-label="Projektmappen" width="wide" className="py-9 md:py-12">
        <h1 className="mb-7 text-3xl font-bold tracking-tight sm:text-4xl">Referenzen</h1>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJEKTE.map((projekt, projectIndex) => {
            const vorschau = projekt.bilder.slice(0, 3);
            const collage = vorschau.length === 3;

            return (
              <li key={projekt.slug}>
                <Link
                  href={`/referenzen/${projekt.slug}`}
                  className="group flex h-full flex-col rounded-[1.4rem] border border-border bg-card p-2.5 text-card-foreground shadow-sm transition-colors hover:border-brand/60 focus-visible:rounded-[1.4rem]"
                >
                  <div className={`${winterStyles.projectPreview} relative grid aspect-[16/10] gap-1.5 overflow-hidden rounded-[1rem] bg-muted ${collage ? "grid-cols-3 grid-rows-2" : "grid-flow-col auto-cols-fr"}`}>
                    {vorschau.map((bild, index) => (
                      <div key={bild.src} className={`relative min-h-0 overflow-hidden ${collage && index === 0 ? "col-span-2 row-span-2" : ""}`}>
                        <Image
                          src={bild.src}
                          alt=""
                          fill
                          priority={projectIndex === 0 && index === 0}
                          sizes={collage && index !== 0
                            ? "(max-width: 767px) 32vw, (max-width: 1023px) 16vw, 11vw"
                            : "(max-width: 767px) 67vw, (max-width: 1023px) 34vw, 23vw"}
                          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 px-2 pb-2 pt-4">
                    <div>
                      <h2 className="text-base font-semibold leading-snug sm:text-lg">{projekt.title}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {projekt.bilder.length} {projekt.bilder.length === 1 ? "Bild" : "Bilder"}
                      </p>
                    </div>
                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand-text">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {WEITERE_REFERENZEN.length > 0 && (
        <Section surface="muted" width="wide" spacing="compact" aria-label="Weitere Referenzen">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">Weitere Referenzen</h2>
          <PortfolioGallery bilder={WEITERE_REFERENZEN} />
        </Section>
      )}

      <Section surface="base">
        <PartnerBrandSpotlight
        title="Qualität, die man sieht: Unsere Partnerschaft mit HÖNING"
        subtitle="Exzellente Ergebnisse beginnen mit erstklassigen Materialien."
        description="Jedes unserer Referenzprojekte basiert auf dem Versprechen, nur das Beste zu verwenden. Als Partner von HÖNING garantieren wir den Einsatz von Produkten, die in Sachen Langlebigkeit, Ästhetik und Funktionalität Maßstäbe setzen."
        ctaText="Neue Fenster & Fensteraustausch"
        ctaHref="/fenster"
        imageSrc="/bilder_ordner/ueberuns/fensterbau-werkstatt.webp"
        />
      </Section>

      <CTA />
    </>
  );
}
