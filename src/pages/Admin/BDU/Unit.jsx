import React from "react";
import styles from "./BDU.module.css";
import { useParams } from "react-router-dom";

const Unit = () => {
  const { unit } = useParams();
  const displayName = unit
    ? unit.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Unit";

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>{displayName}</h1>
        <p className={styles.subtitle}>{displayName} campus</p>
      </div>

      <div className={styles.hierarchyCard}>
        <p style={{ color: "#6b7280" }}>
          Content for {displayName} will appear here.
        </p>
      </div>
    </div>
  );
};

export default Unit;
