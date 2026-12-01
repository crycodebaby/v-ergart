"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";

import WorkshopLighting from "./WorkshopLighting";
import styles from "./WorkshopHero.module.css";
import winter from "../winter/WinterDecorations.module.css";

const FRONT_IMAGE = "/bilder_ordner/ueberuns/Toyota_AE_Folierung_1.webp";
const REAR_IMAGE = "/bilder_ordner/ueberuns/Toyota_AE_Folierung_2.webp";
const IMAGE_SIZES = "(max-width: 1023px) 100vw, (max-width: 1400px) 66vw, 900px";

export default function WorkshopScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"front" | "rear">("front");
  const [rearRequested, setRearRequested] = useState(false);
  const [rearReady, setRearReady] = useState(false);
  const [effectsPaused, setEffectsPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const stageVisible = useInView(stageRef, { amount: 0.35 });
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start 25%", "end 25%"] });
  const lightOpacity = useTransform(scrollYProgress, [0, 0.12, 0.86], [1, 1, 0.05]);
  const showRear = view === "rear" && rearReady;
  const idleRunning = stageVisible && pageVisible && !effectsPaused;
  const effectsLabel = effectsPaused ? "Lichteffekte abspielen" : "Lichteffekte pausieren";

  useEffect(() => {
    function updateVisibility() {
      setPageVisible(document.visibilityState === "visible");
    }

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  function requestRear() {
    setRearRequested(true);
  }

  return (
    <div ref={stageRef} className={`${styles.stage} ${winter.workshop}`} data-view={showRear ? "rear" : "front"}>
      <div className={styles.imagePlane}>
        <div className={styles.frontView} aria-hidden={showRear}>
          <Image
            src={FRONT_IMAGE}
            alt="Vorderansicht des Toyota-Firmenfahrzeugs mit blau-weißer Ergart-Folierung"
            fill
            priority
            sizes={IMAGE_SIZES}
            className={styles.vehicle}
          />
          <WorkshopLighting view="front" dimming={lightOpacity} idleRunning={idleRunning && !showRear} paused={effectsPaused} />
        </div>

        {rearRequested ? (
          <div className={styles.rearView} aria-hidden={!showRear}>
            <Image
              src={REAR_IMAGE}
              alt="Heckansicht des Toyota-Firmenfahrzeugs mit dunkelblauen Hecktüren"
              fill
              sizes={IMAGE_SIZES}
              className={styles.vehicle}
              onLoad={() => setRearReady(true)}
              onError={() => {
                setView("front");
                setRearRequested(false);
              }}
            />
            {showRear ? (
              <WorkshopLighting view="rear" dimming={lightOpacity} idleRunning={idleRunning} paused={effectsPaused} />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={styles.shutter} aria-hidden="true">
        <svg className={styles.shutterFilter} width="0" height="0" focusable="false">
          <defs>
            <filter id="workshop-spray-grain" x="-15%" y="-15%" width="130%" height="145%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.53" numOctaves="3" seed="17" result="grain" />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 3.8 0 0 -1.18"
                result="paintDensity"
              />
              <feComposite in="SourceGraphic" in2="paintDensity" operator="in" result="pigment" />
              <feDisplacementMap in="pigment" in2="grain" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
        <div className={styles.shutterSpray}>
          <span className={styles.sprayMist} />
          <span className={styles.sprayStencil} />
        </div>
      </div>

      <div className={styles.viewControls} role="group" aria-label="Fahrzeugansicht und Lichteffekte">
        <button type="button" onClick={() => setView("front")} aria-pressed={!showRear}>
          Front
        </button>
        <button
          type="button"
          onFocus={requestRear}
          onPointerEnter={requestRear}
          onClick={() => {
            requestRear();
            setView("rear");
          }}
          aria-pressed={showRear}
        >
          Heck
        </button>
        <button
          className={styles.effectsControl}
          type="button"
          aria-label={effectsLabel}
          title={effectsLabel}
          onClick={() => setEffectsPaused((paused) => !paused)}
        >
          {effectsPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      </div>
      <span className="sr-only" role="status">
        {view === "rear" && !rearReady ? "Heckansicht wird geladen" : ""}
      </span>
    </div>
  );
}
