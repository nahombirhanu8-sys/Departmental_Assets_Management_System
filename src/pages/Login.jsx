import React, { useState } from "react";
import styles from "./Login.module.css";
import { useNavigate, Link } from "react-router-dom";
import { Lock, User, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Normalize input by trimming whitespace before checks
    const cleanId = id.trim();
    const cleanPassword = password.trim();

    if (!cleanId || !cleanPassword) {
      setError("Please enter your User ID and Password.");
      setIsLoading(false);
      return;
    }

    try {
      // Try API login first
      const response = await login({
        usernameOrEmail: cleanId,
        password: cleanPassword
      });

      // Navigate based on user role from API response
      const userRole = response.user?.role || response.role;
      switch (userRole) {
        case 'ADMIN':
          navigate("/admin");
          break;
        case 'FACULTY':
          navigate("/faculty");
          break;
        case 'STUDENT':
          navigate("/student");
          break;
        default:
          navigate("/student");
      }
    } catch (apiError) {
      console.log('API login failed, trying fallback authentication');

      // Fallback to hardcoded credentials if API fails
      if (cleanId === "1507334" && cleanPassword === "11112222") {
        // Admin credentials
        try {
          localStorage.setItem(
            "userInfo",
            JSON.stringify({ id: cleanId, name: "Admin User", role: "admin" })
          );
        } catch (e) {
          // ignore localStorage errors
        }
        setIsLoading(false);
        navigate("/admin");
        return;
      }

      // Faculty head credentials (computing faculty head)
      if (cleanId === "facultyhead" && cleanPassword === "head1234") {
        try {
          localStorage.setItem(
            "userInfo",
            JSON.stringify({ id: cleanId, name: "Faculty Head", role: "faculty" })
          );
        } catch (e) { }
        setIsLoading(false);
        navigate("/faculty");
        return;
      }

      // --- NEW FALLBACKS FOR TESTING ---
      if (cleanId === "admin2" && cleanPassword === "1234") {
        localStorage.setItem("userInfo", JSON.stringify({ id: "admin2", name: "Test Admin", role: "ADMIN" }));
        localStorage.setItem("token", "mock-token"); // Fake token
        navigate("/admin");
        return;
      }
      if (cleanId === "student2" && cleanPassword === "1234") {
        localStorage.setItem("userInfo", JSON.stringify({ id: "student2", name: "Test Student", role: "STUDENT" }));
        localStorage.setItem("token", "mock-token");
        navigate("/student");
        return;
      }
      if (cleanId === "staff2" && cleanPassword === "1234") {
        localStorage.setItem("userInfo", JSON.stringify({ id: "staff2", name: "Test Staff", role: "STAFF" }));
        localStorage.setItem("token", "mock-token");
        navigate("/student"); // Staff currently use student/staff similar interfaces or need explicit redirect
        return;
      }

      // If API fails and credentials don't match fallback, show error
      setError("Invalid credentials. Please check your User ID and Password.");
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>AssetManager</h1>
          <p className={styles.heroSubtitle}>
            Department Asset & Equipment System
          </p>
        </div>

        <div className={styles.form}>
          {error && (
            <div
              role="alert"
              aria-live="assertive"
              style={{
                marginBottom: "1rem",
                padding: "0.75rem",
                background: "#fef2f2",
                color: "#b91c1c",
                fontSize: "0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #fee2e2",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className={styles.formSpace}>
            <div>
              <label className={styles.label}>User ID</label>
              <div className={styles.relative}>

                <input
                  type="text"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className={styles.input}
                  placeholder="User ID"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className={styles.label}>Password</label>
              <div className={styles.relative}>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.input}
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.btnPrimary}
              disabled={isLoading}
            >
              <span>{isLoading ? "Signing in…" : "Sign In"}</span>
              <ArrowRight size={20} />
            </button>
          </form>

          <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
            <Link to="/forgot-password" className={styles.forgotLink}>
              Forgot your password?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
