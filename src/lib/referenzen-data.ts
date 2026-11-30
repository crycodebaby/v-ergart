export const PROJEKTMAPPEN = [
  {
    slug: "fenstermontage-fensteraustausch",
    title: "Fenstermontage & Fensteraustausch",
  },
  {
    slug: "renovierung-innenausbau-bauarbeiten",
    title: "Renovierung, Innenausbau & Bauarbeiten",
  },
  {
    slug: "estrich-bodenverlegung",
    title: "Estrich & Bodenverlegung",
  },
] as const;

export type ProjektSlug = (typeof PROJEKTMAPPEN)[number]["slug"];

export type ReferenzBild = {
  src: string;
  title: string;
} & (
  | { projekt: ProjektSlug; rubrik?: never }
  | { projekt?: never; rubrik: "Gebäudereinigung" | "Kranarbeiten" }
);

const FENSTER = "fenstermontage-fensteraustausch";
const BAU = "renovierung-innenausbau-bauarbeiten";
const BODEN = "estrich-bodenverlegung";
const VERZEICHNIS = "/bilder_ordner/referenzen/";

// Die ersten drei Bilder einer Mappe bilden in dieser Reihenfolge ihre Vorschau.
// Bilder ohne `projekt` erscheinen direkt in der Übersicht.
const REFERENZEN: ReferenzBild[] = [
  {
    src: `${VERZEICHNIS}fensterelement-montage-hochheben-präziser-einbau.webp`,
    title: "Präziser Einbau eines großen Fensterelements",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}titelbild.webp`,
    title: "Aufmaß am Fensterprofil",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}silikon-blech-verklebung-neben-fensterelement.webp`,
    title: "Detailverklebung am Fensterelement",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}custom-maße-maßanfertigung-fensterelement-auf-anhaenger-transport.webp`,
    title: "Transport einer Maßanfertigung",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}mehrere-fensterelemente-auf-anhaenger-festgeschnallt-sicherer-transport.webp`,
    title: "Sicherer Transport mehrerer Fensterelemente",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}mehrere-fensterlemente-auf-anhaenger-festgeschnallt-sicherer-transport.webp`,
    title: "Fensterelemente auf dem Montageanhänger",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}riesiges-fensterelement-auf-anhaenger.webp`,
    title: "Logistik für ein großformatiges Fensterelement",
    projekt: FENSTER,
  },
  {
    src: `${VERZEICHNIS}der-hausmeister-profi-bauarbeiten.webp`,
    title: "Bauarbeiten im Innenbereich",
    projekt: BAU,
  },
  {
    src: `${VERZEICHNIS}gartenpflege-neuss-renovierung.webp`,
    title: "Renovierter Wohnraum",
    projekt: BAU,
  },
  {
    src: `${VERZEICHNIS}stuetz-balken-installiert-tragfaehigkeit-verbessern-fensterbalkon-terrassenelement.webp`,
    title: "Montage von Stützbalken",
    projekt: BAU,
  },
  {
    src: `${VERZEICHNIS}einbaue-tuerelement-nebeneingangstuer-hoening-qualitaetstuer.webp`,
    title: "Montierte HÖNING-Nebeneingangstür",
    projekt: BAU,
  },
  {
    src: `${VERZEICHNIS}neubau-wohnung-bodenverlegung-laminat-aus-deutscher-manufaktur-hochwertiger-laminatboden.webp`,
    title: "Laminatboden im Wohnraum",
    projekt: BODEN,
  },
  {
    src: `${VERZEICHNIS}neu-verlegter-estrich-boden-in-wohnanlage.webp`,
    title: "Frisch verlegter Estrich in einer Wohnanlage",
    projekt: BODEN,
  },
  {
    src: `${VERZEICHNIS}neueinbau-fensterelement-und-bodenverlegung-mit-lasermessung-maßgenauigkeit.webp`,
    title: "Aufmaß für Fenstereinbau und Bodenverlegung",
    projekt: BODEN,
  },
  {
    src: `${VERZEICHNIS}spezielle-kranarbeiten-in-urbaner-umgebung.webp`,
    title: "Kraneinsatz im Stadtgebiet",
    rubrik: "Kranarbeiten",
  },
  {
    src: `${VERZEICHNIS}gebaeudereinigung-privathaushalt-neuss-fenster.webp`,
    title: "Gebäudereinigung an einem Privathaushalt",
    rubrik: "Gebäudereinigung",
  },
  {
    src: `${VERZEICHNIS}reinigungsservice-neuss-fensterbau.webp`,
    title: "Reinigung nach dem Fensterbau",
    rubrik: "Gebäudereinigung",
  },
];

export const PROJEKTE = PROJEKTMAPPEN.map((mappe) => ({
  ...mappe,
  bilder: REFERENZEN.filter((bild) => bild.projekt === mappe.slug),
})).filter((mappe) => mappe.bilder.length > 0);

export const WEITERE_REFERENZEN = REFERENZEN.filter((bild) => !bild.projekt);
