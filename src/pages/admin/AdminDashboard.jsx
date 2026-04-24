import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllRegistrations } from "../../services/api";
import { useTournaments } from "../../context/TournamentContext";

export default function AdminDashboard() {
  const { tournaments } = useTournaments();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllRegistrations()
      .then((r) => setRegistrations(r.data))
      .catch(() => setRegistrations([]))
      .finally(() => setLoading(false));
  }, []);

  // Compute stats
  const total = registrations.length;
  const paid = registrations.filter((r) => r.status === "PAID").length;
  const pending = registrations.filter((r) => r.status === "PENDING").length;
  const revenue = paid * 0; // Will compute per-tournament below
  let totalRevenue = 0;
  registrations.forEach((reg) => {
    if (reg.status === "PAID") {
      const t = tournaments.find((t) => t.name === reg.tournament);
      totalRevenue += t?.fee || 0;
    }
  });

  // Per-tournament breakdown
  const breakdown = tournaments.map((t) => {
    const regs = registrations.filter((r) => r.tournament === t.name);
    const paidRegs = regs.filter((r) => r.status === "PAID");
    return {
      ...t,
      totalRegs: regs.length,
      paidRegs: paidRegs.length,
      revenue: paidRegs.length * t.fee,
    };
  });

  // Recent registrations
  const recent = [...registrations]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const stats = [
    { label: "Total Registrations", value: total, sub: "all time", color: "var(--accent2)" },
    { label: "Paid", value: paid, sub: `${total > 0 ? Math.round((paid/total)*100) : 0}% conversion`, color: "var(--success)" },
    { label: "Pending", value: pending, sub: "awaiting payment", color: "var(--warning)" },
    { label: "Revenue", value: `₹${totalRevenue.toLocaleString()}`, sub: "from paid entries", color: "var(--accent)" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div className="label">Admin Panel</div>
        <h1>DASHBOARD</h1>
        <p>Overview of all tournament activity</p>
      </div>

      {/* Stats */}
      <div className="dashboard-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label} style={{ "--accent-color": s.color }}>
            <div className="stat-label">{s.label}</div>
            {loading ? (
              <div style={{ height: 42, display: "flex", alignItems: "center" }}>
                <span className="spinner" style={{ color: s.color }} />
              </div>
            ) : (
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            )}
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Per-tournament breakdown */}
      <div className="table-wrapper" style={{ marginBottom: 32 }}>
        <div className="table-header">
          <h3>TOURNAMENT BREAKDOWN</h3>
          <Link to="/admin/tournaments" className="btn btn-outline btn-sm">
            Manage →
          </Link>
        </div>
        <table>
          <thead>
            <tr>
              <th>Tournament</th>
              <th>Fee</th>
              <th>Registrations</th>
              <th>Paid</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {breakdown.map((t) => (
              <tr key={t.id}>
                <td>
                  <span style={{ marginRight: 8 }}>{t.icon}</span>
                  {t.name}
                </td>
                <td>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
                    ₹{t.fee}
                  </span>
                </td>
                <td>{t.totalRegs}</td>
                <td>
                  <span className="status-badge status-paid">{t.paidRegs}</span>
                </td>
                <td>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--success)" }}>
                    ₹{t.revenue.toLocaleString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Registrations */}
      <div className="table-wrapper">
        <div className="table-header">
          <h3>RECENT REGISTRATIONS</h3>
          <Link to="/admin/registrations" className="btn btn-outline btn-sm">
            View All →
          </Link>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Tournament</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", padding: 40 }}>
                  <span className="spinner" />
                </td>
              </tr>
            ) : recent.length === 0 ? (
              <tr>
                <td colSpan={4}>
                  <div className="empty-state">
                    <p>No registrations yet</p>
                  </div>
                </td>
              </tr>
            ) : (
              recent.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{r.fullName}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.email}</div>
                  </td>
                  <td>{r.tournament}</td>
                  <td>
                    <span className={`status-badge status-${r.status?.toLowerCase()}`}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
                    }) : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}