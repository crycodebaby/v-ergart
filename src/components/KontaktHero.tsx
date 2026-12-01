import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export default function KontaktHero() {
  return (
    <Section spacing="compact">
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div className="min-w-0">
          <h1 className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-foreground">
            Persönlich &amp;{" "}
            <span className="block text-brand-text">direkt erreichbar.</span>
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Ob Beratung, Angebot oder eine kurze Frage. Schreiben Sie uns oder
            sprechen Sie direkt mit unserem Team.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-6">
            <Button asChild size="lg" className="px-5">
              <a href="#anfrage">Anfrage schreiben</a>
            </Button>
            <a href="#kennenlerntermin" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-text underline-offset-4 hover:underline">
              Kennenlerntermin
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border md:aspect-[4/3]">
          <Image
            src="/bilder_ordner/kontakt/team_ergart.webp"
            alt="Das Team von Ergart"
            fill
            className="object-cover object-[center_33%]"
            sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 48vw, 580px"
            priority
          />
        </div>
      </div>
    </Section>
  );
}
