import { motion, type MotionValue } from "framer-motion";

import styles from "./WorkshopLighting.module.css";

type WorkshopLightingProps = {
  view: "front" | "rear";
  dimming: MotionValue<number>;
  idleRunning: boolean;
  paused: boolean;
};

export default function WorkshopLighting({ view, dimming, idleRunning, paused }: WorkshopLightingProps) {
  return (
    <motion.div
      className={styles.lights}
      data-lighting={view}
      data-idle-running={idleRunning}
      data-effects-paused={paused}
      style={{ opacity: dimming }}
      aria-hidden="true"
    >
      {view === "front" ? (
        <>
          <div className={styles.ignition}>
            <span className={styles.lightSpill} />
            <span className={styles.lampFar} />
            <span className={styles.lampNear} />
          </div>
          <div className={styles.startSignals}>
            <span className={styles.signalFront} />
            <span className={styles.signalMirror} />
          </div>
          <span className={`${styles.lampFar} ${styles.idleGlow}`} />
          <span className={`${styles.signalFar} ${styles.idleSignal} ${styles.farCue}`} />
          <span className={`${styles.lampNear} ${styles.idleGlow} ${styles.nearGlowCue}`} />
          <div className={`${styles.idleSignal} ${styles.nearSignalCue}`}>
            <span className={styles.signalFront} />
            <span className={styles.signalMirror} />
          </div>
          <span className={`${styles.lightSpill} ${styles.idleGlow} ${styles.floorCue}`} />
        </>
      ) : (
        <>
          <div className={`${styles.tailRed} ${styles.ignition}`}>
            <span className={`${styles.whiteLens} ${styles.whiteLensLeft}`} />
            <span className={`${styles.whiteLens} ${styles.whiteLensRight}`} />
            <span className={`${styles.upperBrake} ${styles.upperBrakeIdle}`} />
          </div>
          <div className={`${styles.rearCue} ${styles.reverseWhite}`} />
          <div className={`${styles.rearCue} ${styles.rearLeftCue}`}>
            <span className={styles.signalTailLeft} />
          </div>
          <div className={`${styles.rearCue} ${styles.rearRightCue}`}>
            <span className={styles.signalTailRight} />
            <span className={styles.signalRearMirror} />
          </div>
          <div className={`${styles.rearCue} ${styles.brakeGlow}`}>
            <span className={styles.upperBrake} />
          </div>
          <div className={`${styles.rearCue} ${styles.workshopReflection}`} />
        </>
      )}
    </motion.div>
  );
}
