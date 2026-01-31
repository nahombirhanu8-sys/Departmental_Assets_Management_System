import React, { useState } from "react";
import styles from "./faculty.module.css";

const ReportDamage = () => {
  const [asset, setAsset] = useState("");
  const [desc, setDesc] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className={styles.container}>
      <h3>Report Damage / Maintenance Request</h3>
      {!sent ? (
        <form onSubmit={submit} className={styles.form}>
          <div>
            <label>Asset Name</label>
            <input
              className={styles.input}
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Description</label>
            <textarea
              className={styles.textarea}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={3}
              required
            />
          </div>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            type="submit"
          >
            Send Report
          </button>
        </form>
      ) : (
        <div className={styles.confirm}>Maintenance request sent to admin.</div>
      )}
    </div>
  );
};

export default ReportDamage;
