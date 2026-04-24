import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [creds, setCreds] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate async check
    await new Promise((r) => setTimeout(r, 400));

    const success = login(creds.username, creds.password);
    if (success) {
      navigate("/admin/dashboard");
    } else {
      setError("Invalid credentials. Try admin / admin123");
    }
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div style={{
          display: "inline-block",
          padding: "6px 14px",
          background: "rgba(232,255,71,0.08)",
          border: "1px solid rgba(232,255,71,0.2)",
          borderRadius: 8,
          fontSize: 11,
          fontFamily: "var(--font-mono)",
          letterSpacing: 2,
          color: "var(--accent)",
          marginBottom: 20,
        }}>
          ADMIN ACCESS
        </div>

        <h2>SIGN IN</h2>
        <p className="subtitle">Enter your admin credentials to continue</p>

        {error && (
          <div className="form-error" style={{ marginBottom: 20 }}>
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              className="form-input"
              placeholder="admin"
              required
              value={creds.username}
              onChange={(e) => setCreds({ ...creds, username: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              required
              value={creds.password}
              onChange={(e) => setCreds({ ...creds, password: e.target.value })}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: 8 }}
            disabled={loading}
          >
            {loading ? <span className="spinner" /> : "Sign In →"}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
          Default: admin / admin123
        </p>
      </div>
    </div>
  );
}