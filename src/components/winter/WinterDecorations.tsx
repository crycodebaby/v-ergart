import type { CSSProperties } from "react";
import { Snowflake } from "lucide-react";
import styles from "./WinterDecorations.module.css";

const FLAKE_PATH = "M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4 1-1-4m13 7-4-1 1 4M4 14l4-1-1 4m13-7-4 1 1-4";

export function WinterSnowfall() {
  return (
    <div className={styles.snowControls}>
      <label className={styles.snowToggle} title="Schneefall ein- oder ausblenden">
        <input type="checkbox" className="sr-only" />
        <Snowflake size={18} aria-hidden="true" />
        <span className="sr-only">Schneefall ausblenden</span>
      </label>
      <div className={styles.snowfall} aria-hidden="true" data-winter-snowfall>
        {Array.from({ length: 24 }, (_, index) => {
          const isLarge = index % 3 === 0;
          const drift = index % 2 === 0 ? 38 + (index * 11) % 43 : -30 - (index * 7) % 37;

          return (
            <svg
              key={index}
              className={styles.flake}
              viewBox="0 0 24 24"
              focusable="false"
              style={{
                left: `${4 + (index * 19) % 93}%`,
                width: `${isLarge ? 11 + (index * 5) % 7 : 6 + (index * 3) % 7}px`,
                "--snow-drift": `${drift}px`,
                "--snow-opacity": isLarge ? 0.42 : 0.29,
                animationDuration: `${15 + (index * 5) % 13}s`,
                animationDelay: `-${((index * 2.73) % 26).toFixed(2)}s`,
              } as CSSProperties}
            >
              {isLarge
                ? <path d={FLAKE_PATH} fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                : <circle cx="12" cy="12" r="6" fill="currentColor" />}
            </svg>
          );
        })}
      </div>
    </div>
  );
}

export function AdventCandles({ week }: { week: number }) {
  if (week === 0) return null;

  return (
    <div className={styles.advent} data-advent-week={week}>
      <div className={styles.candleTray} aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index} className={styles.candle} data-lit={index < week} />
        ))}
      </div>
      <span>{week}. Advent</span>
    </div>
  );
}

export function WinterHeaderSnow() {
  return (
    <svg
      className={styles.headerSnow}
      viewBox="0 0 1440 28"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-winter-header
    >
      <path className={styles.snowEdge} d="M0 8C36 6 59 13 97 12c41-1 53-6 89-4 28 1 53 7 87 7 40 0 68-4 111-3 53 2 79 6 125 6 51 0 77-5 126-3 48 1 67 5 108 4 41-2 63-6 108-6 50 0 70 4 120 3 38-1 69-7 116-7 42 0 64 5 104 5 47 0 72-8 116-8 42 0 82 5 133 1v12c-59 4-89 0-131 0-53-1-83 5-124 4-33 0-68-5-108-4-50 2-72 5-116 5-51 1-76-3-124-4-42 0-74 5-110 5-38 0-76-4-112-4-43-1-75 3-121 2-36 0-68-5-109-5-49-1-76 3-118 1-44-1-61-5-86-4-29 1-49 6-89 5-35-1-57-5-93-2Z" />
      <path className={styles.icicles} d="m18 16 4 9 4-9m74 0 3 12 5-11m58 0 3 7 4-7m1093 0 5 9 5-10m79 1 3 10 5-11m55 0 4 8 4-8" />
      <path className={styles.snowHighlight} d="M0 10c42-3 62 5 101 4 39-1 49-6 83-5m1078 6c44-2 68-9 111-7 29 1 45 3 67 1" />
    </svg>
  );
}

export function WinterFooterScene() {
  return (
    <div className={styles.footerScene} aria-hidden="true" data-winter-footer>
      <div className={styles.footerInner}>
        <svg viewBox="0 0 236 135" className={styles.snowman} focusable="false">
          <defs>
            <linearGradient id="ergart-snowman-shade" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#c3dcef" />
            </linearGradient>
          </defs>
          <path d="M7 125c29-2 54-12 85-13 35-1 57 8 90 8 18 0 31-4 48-2v13H7Z" fill="#d3e8f6" fillOpacity=".62" />
          <path d="M14 127c19 0 33-5 51-6m123 5c14 0 24-4 39-4" fill="none" stroke="#f8fcff" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="131" cy="121" rx="42" ry="6" fill="#698eaf" fillOpacity=".24" />
          <path d="m106 81-29-14-12-15m14 16-18 1m99 13 25-16 9-15m-10 15 16-2" fill="none" stroke="#74543f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="132" cy="99" rx="35" ry="23" fill="url(#ergart-snowman-shade)" stroke="#88aac2" strokeWidth="1.4" />
          <ellipse cx="130" cy="78" rx="26" ry="20" fill="url(#ergart-snowman-shade)" stroke="#88aac2" strokeWidth="1.4" />
          <circle cx="127" cy="49" r="21" fill="url(#ergart-snowman-shade)" stroke="#88aac2" strokeWidth="1.4" />
          <path d="M106 65c11 5 28 5 40-2l3 6c-13 9-32 9-46 3Z" fill="#087cac" />
          <path d="M139 71c2 9 3 15 0 24l9 1c4-6 4-18 0-27Z" fill="#0695c2" />
          <path d="m140 91 8 2m-8-6 9 2" stroke="#83d3e8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M108 40c1-9 2-23 13-27 10-4 23 1 29 10l-10-2 5 16Z" fill="#a93f51" stroke="#863849" strokeWidth="1.3" />
          <path d="M118 16c8-3 15 0 21 7m-15-4 10 13" fill="none" stroke="#d76b75" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="151" cy="24" r="5.5" fill="#f8fcff" stroke="#b6cddd" />
          <path d="M106 35c10 0 27-3 37-2a4 4 0 0 1 1 8c-11-1-26 2-37 2a4 4 0 0 1-1-8Z" fill="#f9fcff" stroke="#a9c4d7" />
          <circle cx="121" cy="47" r="1.9" fill="#273849" />
          <circle cx="133" cy="46" r="1.9" fill="#273849" />
          <path d="M128 50c5 0 13 1 23 4-8 2-17 3-23 2a3 3 0 0 1 0-6Z" fill="#e88b45" />
          <path d="m134 51 2 4m3-3 2 2" stroke="#b65d35" strokeWidth=".9" strokeLinecap="round" />
          <path d="M120 58c4 4 9 4 12 1" fill="none" stroke="#384958" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M113 52h2m23 2h2" stroke="#d68d90" strokeWidth="2" strokeLinecap="round" />
          <circle cx="126" cy="81" r="2.1" fill="#395265" />
          <circle cx="126" cy="93" r="2.2" fill="#395265" />
          <circle cx="128" cy="104" r="2.2" fill="#395265" />
          <g fill="none" stroke="#7eacc6" strokeWidth="1.15" strokeLinecap="round">
            <path d={FLAKE_PATH} transform="translate(56 24) scale(.65)" />
            <path d={FLAKE_PATH} transform="translate(189 31) scale(.7)" />
            <path d={FLAKE_PATH} transform="translate(37 80) scale(.38)" />
            <path d={FLAKE_PATH} transform="translate(204 86) scale(.46)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
