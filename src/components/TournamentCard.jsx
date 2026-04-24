import { useNavigate } from "react-router-dom";

export default function TournamentCard({ tournament }) {
  const navigate = useNavigate();
  const { name, fee, icon, sport, maxTeams, registered = 0 } = tournament;
  const spotsLeft = maxTeams - registered;

  return (
    <div
      className="tournament-card"
      onClick={() => navigate("/register", { state: { tournament: name } })}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div className="tc-sport-icon">{icon}</div>
        <div>
          <div className="tc-name">{name}</div>
          <div className="tc-meta">
            <span className="tc-badge">{sport}</span>
            <span className="tc-badge" style={{ marginLeft: 6 }}>
              {maxTeams} Teams
            </span>
          </div>
        </div>
      </div>

      <div className="tc-footer">
        <div>
          <div className="tc-fee">
            ₹{fee.toLocaleString()}
            <span>&nbsp;entry fee</span>
          </div>
          <div className="tc-spots">
            {spotsLeft > 0 ? (
              <span style={{ color: spotsLeft < 4 ? "var(--warning)" : "var(--text-muted)" }}>
                {spotsLeft} spots left
              </span>
            ) : (
              <span style={{ color: "var(--danger)" }}>Full</span>
            )}
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/register", { state: { tournament: name } });
          }}
        >
          Register →
        </button>
      </div>
    </div>
  );
}