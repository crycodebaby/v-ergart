/**
 * ChristmasProvider – Server Component für Weihnachts-Effekte
 *
 * Rendert die Effekte basierend auf dem Modus:
 * - off: Nichts
 * - simple: Nur Weihnachtsgruß
 * - full: Gruß + Lichterkette + Schneefall + Dekorationen
 */
import {
  DEFAULT_CHRISTMAS_GREETING,
  type ChristmasMode,
} from "@/lib/site-settings-queries";
import { ChristmasGreeting } from "./ChristmasGreeting";
import { ChristmasLights } from "./ChristmasLights";
import { Snowfall } from "./Snowfall";
import { ChristmasCornerDecorations, WinterCornerFrost } from "./ChristmasDecorations";

type ChristmasProviderProps = {
  mode: ChristmasMode;
  greetingText?: string;
  winterEnabled: boolean;
};

export function ChristmasProvider({ mode, greetingText, winterEnabled }: ChristmasProviderProps) {

  // Nichts anzeigen wenn deaktiviert
  if (mode === "off") {
    return null;
  }

  return (
    <>
      {/* === Voller Modus: Alle Effekte === */}
      {mode === "full" && !winterEnabled && (
        <>
          {/* Schneefall (Desktop only, unter Inhalt, z-index 1) */}
          <Snowfall />
          
          {/* Frost-Effekt in den oberen Ecken */}
          <WinterCornerFrost />
          
          {/* Dekorative Elemente (Tanne, Geschenk, Schneeflocken) */}
          <ChristmasCornerDecorations />
        </>
      )}

      {/* === Lichterkette nur im vollen Modus === */}
      {mode === "full" && <ChristmasLights />}

      {/* === Weihnachtsgruß bei simple UND full === */}
      <ChristmasGreeting greetingText={greetingText || DEFAULT_CHRISTMAS_GREETING} />
    </>
  );
}
