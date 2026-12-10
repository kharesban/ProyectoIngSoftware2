import { useState } from "react";
import styles from "../Styles/Dashboard.module.css";

function getYoutubeEmbedUrl(url) {
  try {
    const parsedUrl = new URL(url);

    let videoId = "";

    if (parsedUrl.hostname.includes("youtu.be")) {
      videoId = parsedUrl.pathname.substring(1);
    }

    if (parsedUrl.hostname.includes("youtube.com")) {
      videoId = parsedUrl.searchParams.get("v");
    }

    if (!videoId) {
      return "";
    }

    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return "";
  }
}

export default function EvidenceModal({
  option,
  onContinue,
  isLast,
}) {
  const evidence = option.evidence || {};

  const type = evidence.type;
  const [missingImage, setMissingImage] = useState(null);

  return (
    <div className={styles.evidenceReveal}>

      <div className={styles.revealTop}>

        <span>
          EVIDENCE SELECTED
        </span>

        <b>
          {option.id.toUpperCase()}
        </b>

      </div>

      <div className={styles.evidenceCard}>

        <div className={styles.evidenceStamp}>
          CONFIRMED
        </div>

        <p className={styles.evidenceType}>

          {type === "youtube" &&
            "▶ YOUTUBE EVIDENCE"}

          {type === "image" &&
            "▣ PHOTO EVIDENCE"}

          {type === "message" &&
            "✦ CONFIDENTIAL MESSAGE"}

        </p>

        <h3>
          {evidence.title}
        </h3>

        {/* =========================
            YOUTUBE
        ========================== */}

        {type === "youtube" &&
          evidence.source && (

            <div className={styles.youtubeWrapper}>

              <iframe
                src={getYoutubeEmbedUrl(
                  evidence.source
                )}

                title={evidence.title}

                className={
                  styles.youtubeVideo
                }

                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"

                allowFullScreen
              />

            </div>

          )}

        {/* =========================
            FOTO
        ========================== */}

        {type === "image" &&
          evidence.source && missingImage !== evidence.source && (

            <img
              className={
                styles.memoryImage
              }

              src={evidence.source}

              alt={evidence.title}
            />

          )}

        {/* =========================
            MENSAJE
        ========================== */}

        {type === "message" && (

          <div
            className={
              styles.memoryMessage
            }
          >

            <span>
              “
            </span>

            <p>
              {evidence.source}
            </p>

            <span>
              ”
            </span>

          </div>

        )}

        {type === "image" && missingImage === evidence.source && (
          <p role="status">Esta fotografía sigue pendiente en el archivo de recuerdos.</p>
        )}

        <p
          className={
            styles.evidenceDescription
          }
        >
          {evidence.description}
        </p>

        {option.secret && (

          <div
            className={
              styles.secretNotice
            }
          >
            🔓 SECRET EVIDENCE UNLOCKED
          </div>

        )}

      </div>

      <button
        className={
          styles.continueButton
        }

        onClick={onContinue}
      >

        {isLast
          ? "OPEN FINAL VERDICT →"
          : "CONTINUE TRIAL →"}

      </button>

    </div>
  );
}