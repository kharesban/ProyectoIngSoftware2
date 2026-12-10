import styles from "../Styles/Dashboard.module.css";

export default function TrialTransition({
  chapter,
  chapterNumber,
  onContinue,
}) {
  return (
    <div
      className={
        styles.transitionScreen
      }
    >

      <div
        className={
          styles.transitionNoise
        }
      />

      <p>
        CHAPTER {chapterNumber}
      </p>

      <h1>
        {chapter}
      </h1>

      <div
        className={
          styles.transitionLine
        }
      />

      <strong>
        EVIDENCE UPDATED
      </strong>

      <span>
        THE TRIAL CONTINUES
      </span>

      <button
        className={
          styles.continueButton
        }

        onClick={onContinue}
      >
        CONTINUE →
      </button>

    </div>
  );
}