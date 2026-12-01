import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Section } from "@/components/ui/section";
import { getAdventWeek } from "@/lib/advent";
import WorkshopScene from "./home/WorkshopScene";
import styles from "./home/WorkshopHero.module.css";
import { AdventCandles } from "./winter/WinterDecorations";
import winter from "./winter/WinterDecorations.module.css";

export default function Hero() {
  return (
    <Section aria-label="Alexander Ergart in Neuss" width="wide" className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            Unser Neuer. <span>Auf Achse.</span>
          </h1>
          <p className={styles.description}>Werkzeug und Material an Bord. Bereit für Ihren Auftrag.</p>
          <Link href="#leistungen" className={styles.servicesLink}>
            Leistungen ansehen
            <ArrowDownRight aria-hidden="true" size={17} />
          </Link>
          <AdventCandles week={getAdventWeek()} />
        </div>

        <WorkshopScene />

        <div className={styles.team}>
          <figure className={`${styles.teamImage} ${winter.snowRim}`}>
            <Image
              src="/bilder_ordner/ueberuns/teamfoto-vor-hauptzentrale-ergart.webp"
              alt="Teammotiv mit fünf Personen in dunkelblauer Ergart-Arbeitskleidung"
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1400px) 28vw, 385px"
            />
          </figure>
          <Link href="/karriere" className={styles.hiringPoster}>
            <span>Übrigens: <strong>Wir stellen ein!</strong></span>
            <span className={styles.hiringArrow} aria-hidden="true">
              <ArrowUpRight size={17} />
            </span>
          </Link>
        </div>
      </div>
    </Section>
  );
}
