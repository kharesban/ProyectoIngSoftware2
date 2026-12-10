import styles from "../Styles/Dashboard.module.css";

export default function TrialHeader({
  questionNumber,
  totalQuestions,
  chapter,
  chapterNumber,
  bond,
  evidenceCount,
  hints,
  onHint,
}) {
  const progress =
    (questionNumber / totalQuestions) * 100;

  return (
    <header
      className={
        styles.trialHeader
      }
    >

      <div
        className={
          styles.headerTop
        }
      >

        <div>

          <div
            className={
              styles.logoMini
            }
          >
            SPECIAL TRIAL
          </div>

          <div
            className={
              styles.chapterLabel
            }
          >
            CHAPTER {chapterNumber}
            {" — "}
            {chapter}
          </div>

        </div>

        <div
          className={
            styles.caseCounter
          }
        >

          <span>
            CASE
          </span>

          <strong>
            {String(
              questionNumber
            ).padStart(2, "0")}
          </strong>

          <small>
            /
            {String(
              totalQuestions
            ).padStart(2, "0")}
          </small>

        </div>

      </div>

      <div
        className={
          styles.progressTrack
        }
      >

        <div
          className={
            styles.progressFill
          }

          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      <div
        className={
          styles.statsRow
        }
      >

        <div
          className={
            styles.stat
          }
        >

          <span>
            EVIDENCE
          </span>

          <strong>
            {String(
              evidenceCount
            ).padStart(2, "0")}

            {" / "}

            {totalQuestions}
          </strong>

        </div>

        <div
          className={
            styles.stat
          }
        >

          <span>
            BOND
          </span>

          <div
            className={
              styles.bondBar
            }
          >

            {Array.from({
              length: 10,
            }).map((_, i) => (

              <i
                key={i}
                className={
                  i <
                  Math.min(
                    10,
                    Math.ceil(
                      bond / 3
                    )
                  )
                    ? styles.bondOn
                    : ""
                }
              />

            ))}

          </div>

        </div>

        <button
          className={
            styles.hintButton
          }

          onClick={onHint}

          disabled={hints <= 0}
        >
          HINT {hints}
        </button>

      </div>

    </header>
  );
}