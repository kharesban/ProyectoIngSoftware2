import trialAnimation from "../assets/trial/class-trial.gif";
import { useMemo, useState } from "react";

import { questData } from "../Data/questData";

import TrialHeader from "../Components/TrialHeader";
import TrialScene from "../Components/TrialScene";
import EvidenceButton from "../Components/EvidenceButton";
import EvidenceModal from "../Components/EvidenceModal";
import EvidenceInventory from "../Components/EvidenceInventory";
import TrialTransition from "../Components/TrialTransition";

import styles from "../Styles/Dashboard.module.css";


export default function Dashboard() {

  // =====================================================
  // DATOS DEL JUICIO
  // =====================================================

  const questions = questData.trial || [];

  const totalQuestions = questions.length;


  // =====================================================
  // ESTADOS
  // =====================================================

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedOption, setSelectedOption] = useState(null);

  const [showEvidence, setShowEvidence] = useState(false);

  const [showTransition, setShowTransition] = useState(false);

  const [showFinal, setShowFinal] = useState(false);

  const [bond, setBond] = useState(0);

  const [hints, setHints] = useState(3);

  const [usedHint, setUsedHint] = useState(false);

  const [evidenceUnlocked, setEvidenceUnlocked] = useState([]);


  // =====================================================
  // PREGUNTA ACTUAL
  // =====================================================

  const question = questions[currentQuestion];


  // =====================================================
  // CAPÍTULO ACTUAL
  // =====================================================

  const currentChapter = question?.chapter || "THE TRIAL";

  const currentChapterNumber =
    question?.chapterNumber || 1;


  // =====================================================
  // EVIDENCIAS
  // =====================================================

  const evidenceList = useMemo(() => {

    return evidenceUnlocked.map((item) => ({
      title:
        item.option?.evidence?.title ||
        "UNKNOWN EVIDENCE",

      type:
        item.option?.evidence?.type ||
        "unknown",

      question:
        item.questionNumber,

      option:
        item.option?.id || "?"
    }));

  }, [evidenceUnlocked]);


  // =====================================================
  // SELECCIONAR RESPUESTA
  // =====================================================

  const handleOptionClick = (option) => {

    if (selectedOption) {
      return;
    }

    setSelectedOption(option);

    // Aumentar vínculo
    setBond((previous) => {

      const newValue =
        previous + (option.bond || 0);

      return Math.min(newValue, 100);

    });

    // Guardar evidencia
    setEvidenceUnlocked((previous) => [

      ...previous,

      {
        questionNumber:
          currentQuestion + 1,

        option
      }

    ]);

    // Mostrar evidencia después de
    // una pequeña pausa para darle
    // sensación de juicio
    setTimeout(() => {

      setShowEvidence(true);

    }, 450);
  };


  // =====================================================
  // SIGUIENTE PREGUNTA
  // =====================================================

  const handleContinue = () => {

    setShowEvidence(false);

    setSelectedOption(null);

    setUsedHint(false);


    // ==============================================
    // SI ERA LA ÚLTIMA PREGUNTA
    // ==============================================

    if (
      currentQuestion >=
      totalQuestions - 1
    ) {

      setTimeout(() => {

        setShowFinal(true);

      }, 350);

      return;
    }


    // ==============================================
    // VERIFICAR SI CAMBIA EL CAPÍTULO
    // ==============================================

    const nextQuestion =
      questions[currentQuestion + 1];


    const chapterChanged =
      nextQuestion.chapterNumber !==
      currentChapterNumber;


    if (chapterChanged) {

      setShowTransition(true);

      return;
    }


    // ==============================================
    // SIGUIENTE PREGUNTA
    // ==============================================

    setCurrentQuestion(
      (previous) =>
        previous + 1
    );
  };


  // =====================================================
  // CONTINUAR DESPUÉS DE TRANSICIÓN
  // =====================================================

  const handleTransitionContinue = () => {

    setShowTransition(false);

    setCurrentQuestion(
      (previous) =>
        previous + 1
    );

  };


  // =====================================================
  // HINT
  // =====================================================

  const handleHint = () => {

    if (hints <= 0) {
      return;
    }

    if (usedHint) {
      return;
    }

    setHints(
      (previous) =>
        Math.max(0, previous - 1)
    );

    setUsedHint(true);
  };


  // =====================================================
  // REINICIAR JUICIO
  // =====================================================

  const handleRestart = () => {

    setCurrentQuestion(0);

    setSelectedOption(null);

    setShowEvidence(false);

    setShowTransition(false);

    setShowFinal(false);

    setBond(0);

    setHints(3);

    setUsedHint(false);

    setEvidenceUnlocked([]);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };


  // =====================================================
  // PANTALLA DE CARGA / ERROR
  // =====================================================

  if (!question) {

    return (

      <main
        className={
          styles.dashboard
        }
      >

        <div
          className={
            styles.errorScreen
          }
        >

          <div
            className={
              styles.errorBox
            }
          >

            <span>
              ERROR 404
            </span>

            <h1>
              CASE NOT FOUND
            </h1>

            <p>
              No se encontraron preguntas
              para iniciar el juicio.
            </p>

          </div>

        </div>

      </main>

    );
  }


  // =====================================================
  // TRANSICIÓN DE CAPÍTULO
  // =====================================================

  if (showTransition) {

    const nextQuestion =
      questions[currentQuestion + 1];

    return (

      <main
        className={
          styles.dashboard
        }
      >

        <TrialTransition

          chapter={
            nextQuestion.chapter
          }

          chapterNumber={
            nextQuestion.chapterNumber
          }

          onContinue={
            handleTransitionContinue
          }

        />

      </main>

    );
  }


  // =====================================================
  // VEREDICTO FINAL
  // =====================================================

  if (showFinal) {

    const final =
      questData.finalMessage || {};


    return (

      <main
        className={
          styles.dashboard
        }
      >

        <div
          className={
            styles.finalScreen
          }
        >

          <div
            className={
              styles.finalBackground
            }
          />

          <div
            className={
              styles.finalContent
            }
          >

            <div
              className={
                styles.finalWarning
              }
            >
              CASE CLOSED
            </div>


            <div
              className={
                styles.finalSymbol
              }
            >
              ⚖
            </div>


            <p
              className={
                styles.finalSmallTitle
              }
            >
              FINAL VERDICT
            </p>


            <h1
              className={
                styles.finalTitle
              }
            >

              {final.title ||
                "VEREDICTO FINAL"}

            </h1>


            <div
              className={
                styles.finalDivider
              }
            />


            <p
              className={
                styles.finalText
              }
            >

              {final.text ||
                "Después de revisar todas las evidencias, el tribunal ha llegado a una conclusión."}

            </p>


            <div
              className={
                styles.finalVerdict
              }
            >

              <span>
                VERDICT
              </span>

              <strong>
                CULPABLE
              </strong>

            </div>


            <p
              className={
                styles.finalSubtext
              }
            >
              La evidencia ha sido
              demasiado contundente.
            </p>


            <div
              className={
                styles.finalStats
              }
            >

              <div>
                <span>
                  QUESTIONS
                </span>

                <strong>
                  {totalQuestions}
                </strong>
              </div>


              <div>
                <span>
                  EVIDENCE
                </span>

                <strong>
                  {evidenceUnlocked.length}
                </strong>
              </div>


              <div>
                <span>
                  BOND
                </span>

                <strong>
                  {bond}
                </strong>
              </div>

            </div>


            {final.video && (

              <div
                className={
                  styles.finalVideoHint
                }
              >

                <span>
                  FINAL EVIDENCE
                </span>

                <a
                  href={
                    final.video
                  }

                  target="_blank"

                  rel="noreferrer"
                >
                  OPEN FINAL VIDEO ↗
                </a>

              </div>

            )}


            <button
              className={
                styles.restartButton
              }

              onClick={
                handleRestart
              }
            >
              ↻ PLAY AGAIN
            </button>

          </div>

        </div>

      </main>

    );
  }


  // =====================================================
  // PANTALLA PRINCIPAL
  // =====================================================

  return (

    <main
      className={
        styles.dashboard
      }
    >

      {/* ==============================================
          FONDO
      =============================================== */}

      <div
        className={
          styles.backgroundNoise
        }
      />

      <div
        className={
          styles.backgroundLines
        }
      />
      <div className={styles.trialBackground}>
    <img
        src={trialAnimation}
        alt=""
        className={styles.trialBackgroundGif}
    />
    </div>


      {/* ==============================================
          HEADER
      =============================================== */}

      <TrialHeader

        questionNumber={
          currentQuestion + 1
        }

        totalQuestions={
          totalQuestions
        }

        chapter={
          currentChapter
        }

        chapterNumber={
          currentChapterNumber
        }

        bond={
          bond
        }

        evidenceCount={
          evidenceUnlocked.length
        }

        hints={
          hints
        }

        onHint={
          handleHint
        }

      />


      {/* ==============================================
          CONTENIDO
      =============================================== */}

      <div
        className={
          styles.mainLayout
        }
      >


        {/* ==========================================
            INVENTARIO
        =========================================== */}

        <EvidenceInventory

          evidence={
            evidenceList
          }

        />


        {/* ==========================================
            ZONA CENTRAL
        =========================================== */}

        <section
          className={
            styles.trialArea
          }
        >


          {/* ========================================
              ESCENA
          ========================================= */}

          <TrialScene />


          {/* ========================================
              PREGUNTA
          ========================================= */}

          <section
            className={
              styles.questionPanel
            }
          >

            <div
              className={
                styles.questionMeta
              }
            >

              <span>
                {question.mode ||
                  "NON-STOP DEBATE"}
              </span>

              <span>
                QUESTION #
                {String(
                  currentQuestion + 1
                ).padStart(2, "0")}
              </span>

            </div>


            <h1
              className={
                styles.questionTitle
              }
            >

              {question.title}

            </h1>


            <p
              className={
                styles.questionText
              }
            >

              {question.question}

            </p>


            {/* ======================================
                HINT
            ======================================= */}

            {usedHint && (

              <div
                className={
                  styles.hintBox
                }
              >

                <span>
                  HINT
                </span>

                <p>
                  Busca la respuesta
                  que tenga mayor
                  conexión emocional
                  con la pregunta.
                </p>

              </div>

            )}


            {/* ======================================
                RESPUESTAS
            ======================================= */}

            <div
              className={
                styles.optionsGrid
              }
            >

              {question.options.map(
                (option, index) => (

                  <EvidenceButton

                    key={
                      option.id
                    }

                    option={
                      option
                    }

                    selected={
                      selectedOption?.id ===
                      option.id
                    }

                    disabled={
                      Boolean(
                        selectedOption
                      )
                    }

                    onClick={() =>
                      handleOptionClick(
                        option
                      )
                    }

                  />

                )
              )}

            </div>


            {/* ======================================
                INDICADOR
            ======================================= */}

            {!selectedOption && (

              <div
                className={
                  styles.selectionPrompt
                }
              >

                <span>
                  ◆
                </span>

                SELECT YOUR ANSWER
                TO PRESENT EVIDENCE

              </div>

            )}

          </section>

        </section>

      </div>


      {/* ==============================================
          EVIDENCIA
      =============================================== */}

      {showEvidence &&
        selectedOption && (

          <div
            className={
              styles.modalLayer
            }
          >

            <div
              className={
                styles.modalBackdrop
              }
            />

            <div
              className={
                styles.modalContainer
              }
            >

              <EvidenceModal

                option={
                  selectedOption
                }

                onContinue={
                  handleContinue
                }

                isLast={
                  currentQuestion ===
                  totalQuestions - 1
                }

              />

            </div>

          </div>

        )}

    </main>

  );
}