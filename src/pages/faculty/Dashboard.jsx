import React, { useState, useEffect } from "react";
import assetService from "../../services/assetService";
import styles from "./faculty.module.css";

const FacultyDashboard = () => {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    assetService.getAllAssets().then(setAssets).catch(console.error);
  }, []);

  const deptOptions = [
    "Computer Engineering",
    "Electrical and Computer Engineering",
  ];
  const [selectedDept, setSelectedDept] = useState(
    "Electrical and Computer Engineering"
  );

  const deptAssets = assets.filter((a) => a.organizationalUnit?.name === selectedDept);
  const total = deptAssets.length;
  const borrowed = deptAssets.filter((a) => a.status === "In Use").length;
  const damaged = deptAssets.filter(
    (a) => a.status === "Broken" || a.status === "Maintenance"
  ).length;

  return (
    <div className={styles.container}>
      <div className={styles.welcome}>
        <h1>Welcome to Faculty Dashboard</h1>
        <p>Manage assets and requests for your department efficiently.</p>
      </div>

      <div className={styles.deptSelector}>
        <label htmlFor="deptSelect">Select Department:</label>
        <select
          id="deptSelect"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className={styles.select}
        >
          {deptOptions.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div>Total Items</div>
          <div className={styles.statValue}>{total}</div>
        </div>

        <div className={styles.statCard}>
          <div>Borrowed</div>
          <div className={styles.statValue}>{borrowed}</div>
        </div>

        <div className={styles.statCard}>
          <div>Damaged</div>
          <div className={styles.statValue}>{damaged}</div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
