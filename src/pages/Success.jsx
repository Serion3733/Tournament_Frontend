import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>REGISTERED!</h2>
        <p>
          You're in! A confirmation email has been sent to your inbox.
          Get ready to compete.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <Link to="/" className="btn btn-primary">
            View More Tournaments
          </Link>
          <Link to="/register" className="btn btn-outline">
            Register Again
          </Link>
        </div>
      </div>
    </div>
  );
}