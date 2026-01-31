import React, { useState, useEffect } from "react";
import styles from "./faculty.module.css";

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("user") || "{}");
      setUser(stored);
    } catch (e) {}
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem("user", JSON.stringify(user));
    } catch (e) {}
    alert("Profile saved locally");
  };

  return (
    <div className={styles.container}>
      <h3>Profile / Settings</h3>
      <div style={{ marginTop: 8 }}>
        <div style={{ marginBottom: 8 }}>
          <label>Name</label>
          <input
            className={styles.input}
            value={user.name || ""}
            onChange={(e) => setUser((u) => ({ ...u, name: e.target.value }))}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>User ID</label>
          <input
            className={styles.input}
            value={user.id || ""}
            onChange={(e) => setUser((u) => ({ ...u, id: e.target.value }))}
          />
        </div>
        <div>
          <label>Role</label>
          <input
            className={styles.input}
            value={user.role || ""}
            onChange={(e) => setUser((u) => ({ ...u, role: e.target.value }))}
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
