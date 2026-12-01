"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_LINKS } from "@/lib/site-links";

export default function ContactBooking() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="kennenlerntermin"
      aria-labelledby="kennenlerntermin-title"
      data-contact-booking-open={isOpen ? "" : undefined}
      className="mt-12 scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-card md:scroll-mt-36 lg:mt-16"
    >
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-muted text-brand-text">
            <CalendarDays size={20} aria-hidden="true" />
          </span>
          <div>
            <h2 id="kennenlerntermin-title" className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              15 Minuten zum Kennenlernen
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Erzählen Sie uns kurz von Ihrem Vorhaben. Wir klären offene Fragen und besprechen den nächsten Schritt.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
            aria-expanded={isOpen}
            aria-controls="kennenlerntermin-kalender"
            aria-describedby="kennenlerntermin-google"
            onClick={() => setIsOpen((open) => !open)}
            className="gap-2 px-4 font-semibold"
          >
            {isOpen ? "Kalender schließen" : "Freie Termine ansehen"}
            <ChevronDown size={16} className={isOpen ? "rotate-180" : undefined} aria-hidden="true" />
          </Button>
          <p id="kennenlerntermin-google" className="text-xs text-muted-foreground">
            Lädt Google Kalender.
          </p>
        </div>
      </div>

      <div id="kennenlerntermin-kalender" hidden={!isOpen} className="border-t border-border">
        {isOpen && (
          <>
            <div className="flex justify-end px-5 py-2 sm:px-8">
              <a
                href={SITE_LINKS.external.googleCalendarBooking}
                target="_blank"
                rel="noopener noreferrer"
                data-track="calendar-booking"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-text underline-offset-4 hover:underline"
              >
                Direkt bei Google buchen
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <iframe
              src={SITE_LINKS.external.googleCalendarEmbed}
              title="Freie Termine für ein Kennenlerngespräch bei Alexander Ergart"
              referrerPolicy="no-referrer"
              width="100%"
              height="600"
              className="block h-[600px] w-full border-0 bg-white"
            />
          </>
        )}
      </div>
    </section>
  );
}
