import React, { useState } from "react";
import styles from "./faculty.module.css";

const initialRequests = [
  {
    id: 1,
    requester: "Mr. Yohannes",
    item: "Dell Latitude 5420",
    purpose: "Lecture",
    status: "Pending",
  },
  {
    id: 2,
    requester: "Ms. Sara",
    item: "Projector Sony VPL",
    purpose: "Seminar",
    status: "Pending",
  },
];

const Approvals = () => {
  const [requests, setRequests] = useState(initialRequests);

  const handle = (id, action) => {
    setRequests((r) =>
      r.map((req) => (req.id === id ? { ...req, status: action } : req))
    );
  };

  return (
    <div className={styles.container}>
      <h3>Approve Borrow Requests</h3>
      <div style={{ marginTop: "1rem" }}>
        {requests.map((r) => (
          <div key={r.id} className={styles.card} style={{ marginBottom: 8 }}>
            <div>
              <strong>{r.item}</strong> — requested by {r.requester}
            </div>
            <div style={{ marginTop: 6 }}>Purpose: {r.purpose}</div>
            <div style={{ marginTop: 8 }} className={styles.btns}>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => handle(r.id, "Approved")}
              >
                Approve
              </button>
              <button
                className={`${styles.btn} ${styles.btnDanger}`}
                onClick={() => handle(r.id, "Rejected")}
              >
                Reject
              </button>
              <span style={{ marginLeft: 12 }}>
                <em>Status: {r.status}</em>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Approvals;
