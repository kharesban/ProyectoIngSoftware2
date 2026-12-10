import trialAnimation from "../assets/trial/class-trial.gif";
import styles from "../Styles/Dashboard.module.css";

export default function TrialScene() {
  return (
    <section className={styles.scene}>

      <img
        src={trialAnimation}
        alt="Class Trial"
        className={styles.sceneGif}
      />

      <div
        className={
          styles.sceneShade
        }
      />

      <div
        className={
          styles.sceneGrid
        }
      />

      <div
        className={
          styles.sceneTag
        }
      >
        CLASS TRIAL
      </div>

      <div
        className={
          styles.sceneCenter
        }
      >

        <span>
          REWIND
        </span>

        <strong>
          OF US
        </strong>

      </div>

      <div
        className={
          styles.sceneCorners
        }
      >

        <span>
          TRUTH
        </span>

        <span>
          MEMORY
        </span>

        <span>
          EVIDENCE
        </span>

      </div>

    </section>
  );
}