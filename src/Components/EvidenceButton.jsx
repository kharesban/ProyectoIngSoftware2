import styles from "../Styles/Dashboard.module.css";

const icons = {
  youtube: "▶",
  image: "▣",
  message: "✦",
};

export default function EvidenceButton({
  option,
  selected,
  disabled,
  onClick,
}) {
  const icon =
    icons[option.evidence?.type] || "◆";

  return (
    <button
      className={`
        ${styles.evidenceButton}
        ${
          selected
            ? styles.evidenceSelected
            : ""
        }
      `}
      onClick={onClick}
      disabled={disabled}
    >

      <span
        className={
          styles.evidenceLetter
        }
      >
        {option.id.toUpperCase()}
      </span>

      <span
        className={
          styles.evidenceBody
        }
      >

        <small>
          {icon} EVIDENCE
        </small>

        <strong>
          {option.text}
        </strong>

      </span>

      <span
        className={
          styles.evidenceArrow
        }
      >
        {selected ? "✓" : "›"}
      </span>

    </button>
  );
}