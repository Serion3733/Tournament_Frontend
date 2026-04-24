import { useState, useEffect } from "react";
import { getAllRegistrations } from "../../services/api";

export default function AdminRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [tournamentFilter, setTournamentFilter] = useState("ALL");

  useEffect(() => {
    getAllRegistrations()
      .then((r) => setRegistrations(r.data))
      .catch(() => setRegistrations([]))
      .finally(() => setLoading(false));
  }, []);

  const tournaments = [...new Set(registrations.map((r) => r.tournament))];

  const filtered = registrations.filter((r) => {
    const matchesSearch =
      !search ||
      r.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      r.email?.toLowerCase().includes(search.toLowerCase()) ||
      r.phone?.includes(search);
    const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
    const matchesTournament =
      tournamentFilter === "ALL" || r.tournament === tournamentFilter;
    return matchesSearch && matchesStatus && matchesTournament;
  });

  const sortedFiltered = [...filtered].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="page">
      <div className="page-header">
        <div className="label">Admin Panel</div>
        <h1>REGISTRATIONS</h1>
        <p>
          {registrations.length} total registrations •{" "}
          {registrations.filter((r) => r.status === "PAID").length} paid
        </p>
      </div>

      <div className="table-wrapper">
        <div className="table-header">
          <h3>ALL REGISTRATIONS</h3>
          <div className="table-filters">
            <input
              className="filter-input"
              placeholder="Search name, email, phone…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Status</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
            </select>
            <select
              className="filter-select"
              value={tournamentFilter}
              onChange={(e) => setTournamentFilter(e.target.value)}
            >
              <option value="ALL">All Tournaments</option>
              {tournaments.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Participant</th>
              <th>Phone</th>
              <th>Tournament</th>
              <th>Status</th>
              <th>Registered</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: 48 }}>
                  <span className="spinner" />
                </td>
              </tr>
            ) : sortedFiltered.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <div className="empty-state">
                    <div className="icon">🔍</div>
                    <p>No registrations match your filters</p>
                  </div>
                </td>
              </tr>
            ) : (
              sortedFiltered.map((r, i) => (
                <tr key={r.id}>
                  <td style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 12 }}>
                    {r.id}
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{r.fullName}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {r.email}
                    </div>
                  </td>
                  <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>
                    {r.phone}
                  </td>
                  <td>{r.tournament}</td>
                  <td>
                    <span
                      className={`status-badge status-${
                        r.status?.toLowerCase() === "paid"
                          ? "paid"
                          : r.status?.toLowerCase() === "pending"
                          ? "pending"
                          : "failed"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {r.createdAt
                      ? new Date(r.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {!loading && sortedFiltered.length > 0 && (
          <div
            style={{
              padding: "12px 20px",
              borderTop: "1px solid var(--border)",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            Showing {sortedFiltered.length} of {registrations.length} registrations
          </div>
        )}
      </div>
    </div>
  );
}