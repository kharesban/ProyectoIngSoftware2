import styles from "../Styles/Dashboard.module.css";

export default function EvidenceInventory({
  evidence,
}) {
  return (
    <aside
      className={
        styles.inventory
      }
    >

      <div
        className={
          styles.inventoryHeader
        }
      >

        <span>
          EVIDENCE
        </span>

        <b>
          {evidence.length}
        </b>

      </div>

      <div
        className={
          styles.inventoryGrid
        }
      >

        {Array.from({
          length: 24,
        }).map((_, index) => {

          const item =
            evidence[index];

          return (
            <div
              key={index}
              className={`
                ${styles.inventoryItem}

                ${
                  item
                    ? styles.inventoryUnlocked
                    : ""
                }
              `}
              title={
                item?.title ||
                "Evidence locked"
              }
            >
              {item
                ? "✓"
                : "?"}
            </div>
          );

        })}

      </div>

      <p
        className={
          styles.inventoryHint
        }
      >
        Cada respuesta desbloquea
        una pieza diferente del
        expediente.
      </p>

    </aside>
  );
}