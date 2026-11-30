"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { ReferenzBild } from "@/lib/referenzen-data";
import "yet-another-react-lightbox/styles.css";

const Lightbox = dynamic(() => import("yet-another-react-lightbox"), { ssr: false });

export function PortfolioGallery({ bilder }: { bilder: ReferenzBild[] }) {
  const [bildIndex, setBildIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {bilder.map((bild, index) => (
          <li key={bild.src}>
            <button
              type="button"
              className="group block h-full w-full overflow-hidden rounded-2xl border border-border bg-card text-left text-card-foreground transition-colors hover:border-brand/60 focus-visible:rounded-2xl"
              aria-label={`${bild.title}, Bild öffnen`}
              aria-haspopup="dialog"
              onClick={() => setBildIndex(index)}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={bild.src}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-slate-950/75 text-white" aria-hidden="true">
                  <Expand size={15} />
                </span>
              </div>
              <div className="px-4 py-3.5">
                <span className="block text-sm font-semibold">{bild.title}</span>
                {bild.rubrik && <span className="mt-1 block text-xs text-muted-foreground">{bild.rubrik}</span>}
              </div>
            </button>
          </li>
        ))}
      </ul>

      {bildIndex !== null && (
        <Lightbox
          open
          close={() => setBildIndex(null)}
          slides={bilder.map((bild) => ({ src: bild.src, alt: bild.title }))}
          index={bildIndex}
          labels={{ Close: "Schließen", Next: "Nächstes Bild", Previous: "Vorheriges Bild" }}
        />
      )}
    </>
  );
}
