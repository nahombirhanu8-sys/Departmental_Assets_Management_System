import React, { useState, useEffect } from "react";
import styles from "./Departments.module.css";
import { Building2, Users, Package } from "lucide-react";
import organizationService from "../../../services/organizationService";

const Departments = () => {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    organizationService.getAllUnits().then(setDepartments).catch(console.error);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>Organization</h1>
      </div>

      <div className={styles.grid}>
        {departments.map((dept) => (
          <div key={dept.id} className={styles.cardDept}>
            <div className={styles.cardTop}>
              <div
                style={{
                  padding: "0.75rem",
                  background: "#eff6ff",
                  borderRadius: "0.5rem",
                  color: "#1e40af",
                }}
              >
                <Building2 size={24} />
              </div>
              <div>
                <h3 className={styles.cardTitle}>{dept.name}</h3>
                <p className={styles.cardSubtitle}>Head: {dept.head}</p>
              </div>
            </div>

            <div className={styles.statsGrid}>
              <div
                style={{
                  textAlign: "center",
                  padding: "0.75rem",
                  background: "#f8fafc",
                  borderRadius: "0.5rem",
                }}
              >
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "#6b7280",
                    marginBottom: "0.25rem",
                  }}
                >
                  <Package size={14} /> <span>Assets</span>
                </p>
                <p style={{ fontWeight: 700, color: "#111827" }}>
                  {dept.assetCount}
                </p>
              </div>
              <div
                style={{
                  textAlign: "center",
                  padding: "0.75rem",
                  background: "#f8fafc",
                  borderRadius: "0.5rem",
                }}
              >
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "#6b7280",
                    marginBottom: "0.25rem",
                  }}
                >
                  <Users size={14} /> <span>Staff</span>
                </p>
                <p style={{ fontWeight: 700, color: "#111827" }}>
                  {dept.id * 5 + 3}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Departments;
