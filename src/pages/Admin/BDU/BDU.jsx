import React, { useEffect, useRef, useState } from "react";
import styles from "./BDU.module.css";
import { useLocation, NavLink } from "react-router-dom";
import {
  Building2,
  GraduationCap,
  Users,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";
import organizationService from "../../../services/organizationService";

const BDU = () => {
  const hierarchy = [
    {
      level: "University",
      name: "Bahir Dar University (BDU)",
      icon: GraduationCap,
    },
    {
      level: "Institute",
      name: "Bahir Dar Institute of Technology (BIT)",
      icon: Building2,
    },
    {
      level: "Faculty",
      name: "Faculty of Electrical Engineering",
      icon: Users,
    },
  ];

  const facultyInfo = {
    departments: 5,
    students: 1250,
    staff: 45,
    established: "2005",
    email: "faculty.ee@bdu.edu.et",
    phone: "+251 58 220 1000",
    description:
      "The Faculty of Electrical Engineering is dedicated to providing quality education in various engineering disciplines, fostering innovation and research excellence.",
  };

  const location = useLocation();
  const orgRef = useRef(null);
  const [highlight, setHighlight] = useState(false);

  const units = ["BIT", "selam", "Peda", "Ybab", "zenzelima", "sebatAmit"];
  const paramsForUnits = new URLSearchParams(location.search);
  let requestedUnit = paramsForUnits.get("unit")
    ? paramsForUnits.get("unit").toUpperCase()
    : null;

  // If unit not provided via query, derive it from the pathname (/admin/bdu/bit/...)
  if (!requestedUnit && location && location.pathname) {
    const parts = location.pathname.split("/").filter(Boolean);
    const bduIndex = parts.findIndex((p) => p.toLowerCase() === "bdu");
    if (bduIndex >= 0 && parts[bduIndex + 1]) {
      requestedUnit = parts[bduIndex + 1].toUpperCase();
    }
  }

  const unitsToRender = requestedUnit
    ? units.filter((u) => u.toUpperCase() === requestedUnit)
    : units;

  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    organizationService.getAllUnits().then(setDepartments).catch(console.error);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(location.search);
      const unit = params.get("unit");
      if (unit && unit.toUpperCase() === "BIT" && orgRef.current) {
        orgRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        // Defer state update to avoid synchronous setState inside effect
        const startTimer = setTimeout(() => {
          setHighlight(true);
        }, 50);
        const endTimer = setTimeout(() => setHighlight(false), 2250);
        return () => {
          clearTimeout(startTimer);
          clearTimeout(endTimer);
        };
      }
    } catch {
      // ignore
    }
  }, [location.search]);

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>Faculty Information</h1>
        <p className={styles.subtitle}>
          Organizational Hierarchy and Faculty Management
        </p>
      </div>

      {/* Hierarchy Path */}
      <div className={styles.hierarchyCard}>
        <h2 className={styles.sectionTitle}>Organizational Structure</h2>
        <div className={styles.hierarchyPath}>
          {hierarchy.map((item, index) => (
            <React.Fragment key={index}>
              <div className={styles.hierarchyItem}>
                <div className={styles.iconWrapper}>
                  <item.icon size={24} />
                </div>
                <div>
                  <p className={styles.hierarchyLevel}>{item.level}</p>
                  <p className={styles.hierarchyName}>{item.name}</p>
                </div>
              </div>
              {index < hierarchy.length - 1 && (
                <ChevronRight className={styles.chevron} size={20} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Faculty Details Grid */}
      <div className={styles.grid}>
        <div className={styles.infoCard}>
          <h3 className={styles.cardTitle}>Faculty Overview</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Dean</span>
              <span className={styles.infoValue}>{facultyInfo.dean}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Established</span>
              <span className={styles.infoValue}>
                {facultyInfo.established}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Departments</span>
              <span className={styles.infoValue}>
                {facultyInfo.departments}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Total Students</span>
              <span className={styles.infoValue}>{facultyInfo.students}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Staff Members</span>
              <span className={styles.infoValue}>{facultyInfo.staff}</span>
            </div>
          </div>
        </div>

        <div className={styles.contactCard}>
          <h3 className={styles.cardTitle}>Contact Information</h3>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <Mail size={20} />
              <div>
                <p className={styles.contactLabel}>Email</p>
                <a
                  href={`mailto:${facultyInfo.email}`}
                  className={styles.contactLink}
                >
                  {facultyInfo.email}
                </a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <Phone size={20} />
              <div>
                <p className={styles.contactLabel}>Phone</p>
                <p className={styles.contactValue}>{facultyInfo.phone}</p>
              </div>
            </div>
          </div>
          <div className={styles.description}>
            <p>{facultyInfo.description}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div
            className={styles.statIcon}
            style={{ background: "#dbeafe", color: "#1e40af" }}
          >
            <Building2 size={28} />
          </div>
          <div>
            <p className={styles.statValue}>{facultyInfo.departments}</p>
            <p className={styles.statLabel}>Departments</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div
            className={styles.statIcon}
            style={{ background: "#dcfce7", color: "#15803d" }}
          >
            <GraduationCap size={28} />
          </div>
          <div>
            <p className={styles.statValue}>{facultyInfo.students}</p>
            <p className={styles.statLabel}>Students</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div
            className={styles.statIcon}
            style={{ background: "#fef3c7", color: "#a16207" }}
          >
            <Users size={28} />
          </div>
          <div>
            <p className={styles.statValue}>{facultyInfo.staff}</p>
            <p className={styles.statLabel}>Staff Members</p>
          </div>
        </div>
      </div>

      {/* Organization Units (as requested) */}
      <div
        ref={orgRef}
        style={{
          marginTop: "1.5rem",
          transition: "box-shadow 0.2s",
          boxShadow: highlight ? "0 0 0 4px rgba(59,130,246,0.12)" : undefined,
        }}
      >
        <h2 className={styles.sectionTitle}>Organization</h2>
        <p style={{ color: "#6b7280", marginTop: "0.25rem" }}>
          Bahir Dar University (BDU)
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          {unitsToRender.map((unit) => (
            <div
              key={unit}
              style={{
                padding: "1rem",
                borderRadius: "0.5rem",
                background: "#fff",
                border: "1px solid #eef2ff",
              }}
            >
              <h3 style={{ margin: 0, marginBottom: "0.5rem" }}>{unit}</h3>
              <p style={{ margin: 0, color: "#6b7280", fontSize: "0.9rem" }}>
                Unit under BIT
              </p>

              {/* For BIT: show Faculty link; render faculty details only when on the faculty route */}
              {unit === "BIT" && (
                <div style={{ marginTop: "0.75rem" }}>
                  <h4 style={{ margin: "0 0 0.5rem 0" }}>Faculty</h4>
                  <div
                    style={{
                      padding: "0.5rem",
                      borderRadius: "0.375rem",
                      background: "#f8fafc",
                      border: "1px solid #f1f5f9",
                    }}
                  >
                    {!location.pathname.includes("/faculty") ? (
                      <NavLink
                        to="/admin/bdu/bit/faculty"
                        className={styles.subItem}
                      >
                        View Faculty
                      </NavLink>
                    ) : (
                      <>
                        <strong>Faculty of Electrical Engineering</strong>
                        <p
                          style={{ margin: "0.25rem 0 0 0", color: "#6b7280" }}
                        >
                          Dean: Mr Solomon {facultyInfo.dean}
                        </p>

                        <div style={{ marginTop: "0.75rem" }}>
                          <h5 style={{ margin: "0 0 0.5rem 0" }}>
                            Departments
                          </h5>
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(160px, 1fr))",
                              gap: "0.5rem",
                            }}
                          >
                            {departments.map((dept) => (
                              <div
                                key={dept.id}
                                style={{
                                  padding: "0.5rem",
                                  borderRadius: "0.375rem",
                                  background: "#ffffff",
                                  border: "1px solid #f8fafc",
                                }}
                              >
                                <strong style={{ display: "block" }}>
                                  {dept.name}
                                </strong>
                                <small style={{ color: "#6b7280" }}>
                                  Head: {dept.head}
                                </small>
                                <div
                                  style={{
                                    marginTop: "0.25rem",
                                    fontWeight: 700,
                                  }}
                                >
                                  {dept.assetCount} assets
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BDU;
