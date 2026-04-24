import { useState } from "react";
import { useTournaments } from "../../context/TournamentContext";
import { useToast } from "../../hooks/useToast";
import Toast from "../../components/Toast";

const SPORT_ICONS = ["🏏", "⚽", "🏀", "🎾", "🏸", "🏐", "🏑", "🥊", "🏊", "🎮"];

const EMPTY_FORM = {
  name: "",
  sport: "",
  fee: "",
  maxTeams: "16",
  icon: "🏆",
};

export default function AdminTournaments() {
  const { tournaments, updateTournament, addTournament, removeTournament } =
    useTournaments();
  const { toast, showToast } = useToast();

  // Inline editing states — keyed by tournament id
  const [editingFees, setEditingFees] = useState({});
  const [editingNames, setEditingNames] = useState({});
  const [editingMaxTeams, setEditingMaxTeams] = useState({});

  // Add form
  const [addForm, setAddForm] = useState(EMPTY_FORM);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleFeeChange = (id, value) => {
    setEditingFees((prev) => ({ ...prev, [id]: value }));
  };

  const handleFeeSave = (id) => {
    const val = Number(editingFees[id]);
    if (!isNaN(val) && val > 0) {
      updateTournament(id, { fee: val });
      showToast("Fee updated successfully", "success");
    }
    setEditingFees((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleNameSave = (id) => {
    const name = editingNames[id]?.trim();
    if (name) {
      updateTournament(id, { name });
      showToast("Name updated", "success");
    }
    setEditingNames((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleMaxTeamsSave = (id) => {
    const val = Number(editingMaxTeams[id]);
    if (!isNaN(val) && val > 0) {
      updateTournament(id, { maxTeams: val });
      showToast("Capacity updated", "success");
    }
    setEditingMaxTeams((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleToggleActive = (id, current) => {
    updateTournament(id, { active: !current });
    showToast(
      !current ? "Tournament activated" : "Tournament deactivated",
      !current ? "success" : "info"
    );
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!addForm.name || !addForm.fee) return;
    addTournament({
      name: addForm.name,
      sport: addForm.sport || addForm.name,
      fee: Number(addForm.fee),
      maxTeams: Number(addForm.maxTeams) || 16,
      icon: addForm.icon,
    });
    setAddForm(EMPTY_FORM);
    setShowAddForm(false);
    showToast(`${addForm.name} added successfully!`, "success");
  };

  const handleDelete = (id) => {
    removeTournament(id);
    setDeleteConfirm(null);
    showToast("Tournament removed", "error");
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="label">Admin Panel</div>
        <h1>MANAGE TOURNAMENTS</h1>
        <p>Edit names, fees, and capacity. Changes reflect live on the site.</p>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 24 }}>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddForm((v) => !v)}
        >
          {showAddForm ? "✕ Cancel" : "+ Add Tournament"}
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="add-tournament-form" style={{ marginBottom: 28 }}>
          <h4>NEW TOURNAMENT</h4>
          <form onSubmit={handleAdd}>
            <div className="add-form-grid">
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Name *</label>
                <input
                  className="form-input"
                  placeholder="e.g. Basketball League"
                  required
                  value={addForm.name}
                  onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sport</label>
                <input
                  className="form-input"
                  placeholder="e.g. Basketball"
                  value={addForm.sport}
                  onChange={(e) => setAddForm({ ...addForm, sport: e.target.value })}
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Fee (₹) *</label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="500"
                  required
                  min="1"
                  value={addForm.fee}
                  onChange={(e) => setAddForm({ ...addForm, fee: e.target.value })}
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Max Teams</label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="16"
                  min="2"
                  value={addForm.maxTeams}
                  onChange={(e) => setAddForm({ ...addForm, maxTeams: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: 16 }}>
              <label className="form-label">Icon</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                {SPORT_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setAddForm({ ...addForm, icon })}
                    style={{
                      width: 40, height: 40,
                      fontSize: 20,
                      background: addForm.icon === icon ? "rgba(232,255,71,0.15)" : "var(--bg3)",
                      border: addForm.icon === icon ? "2px solid var(--accent)" : "1px solid var(--border)",
                      borderRadius: 8,
                      cursor: "pointer",
                    }}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: 20 }}>
              + Add Tournament
            </button>
          </form>
        </div>
      )}

      {/* Tournament List */}
      <div className="tournament-manager">
        {tournaments.map((t) => (
          <div
            className="tm-card"
            key={t.id}
            style={{ opacity: t.active ? 1 : 0.5 }}
          >
            <div className="tm-icon">{t.icon}</div>

            <div className="tm-info">
              {/* Editable Name */}
              {editingNames[t.id] !== undefined ? (
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                  <input
                    className="form-input"
                    style={{ fontSize: 18, padding: "6px 10px", width: 220 }}
                    value={editingNames[t.id]}
                    onChange={(e) =>
                      setEditingNames((prev) => ({ ...prev, [t.id]: e.target.value }))
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleNameSave(t.id)}
                    autoFocus
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => handleNameSave(t.id)}>✓</button>
                </div>
              ) : (
                <div
                  className="tm-name"
                  style={{ cursor: "pointer" }}
                  onClick={() => setEditingNames((prev) => ({ ...prev, [t.id]: t.name }))}
                  title="Click to edit name"
                >
                  {t.name} ✎
                </div>
              )}
              <div className="tm-meta">
                {t.sport} •{" "}
                {/* Editable max teams */}
                {editingMaxTeams[t.id] !== undefined ? (
                  <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
                    <input
                      type="number"
                      style={{
                        width: 60, padding: "2px 6px",
                        background: "var(--bg3)", border: "1px solid var(--border)",
                        borderRadius: 6, color: "var(--text)", fontSize: 12,
                      }}
                      value={editingMaxTeams[t.id]}
                      onChange={(e) =>
                        setEditingMaxTeams((prev) => ({ ...prev, [t.id]: e.target.value }))
                      }
                      onKeyDown={(e) => e.key === "Enter" && handleMaxTeamsSave(t.id)}
                      autoFocus
                    />
                    <button className="btn btn-primary btn-sm" style={{ padding: "2px 8px", fontSize: 11 }} onClick={() => handleMaxTeamsSave(t.id)}>✓</button>
                  </span>
                ) : (
                  <span
                    style={{ cursor: "pointer", textDecoration: "underline dotted" }}
                    onClick={() => setEditingMaxTeams((prev) => ({ ...prev, [t.id]: t.maxTeams }))}
                    title="Click to edit capacity"
                  >
                    {t.maxTeams} teams max
                  </span>
                )}
              </div>
            </div>

            {/* Editable Fee */}
            <div className="tm-fee-edit">
              <span style={{ fontSize: 20, color: "var(--accent)", fontFamily: "var(--font-mono)" }}>₹</span>
              {editingFees[t.id] !== undefined ? (
                <>
                  <input
                    className="tm-fee-input"
                    type="number"
                    value={editingFees[t.id]}
                    onChange={(e) => handleFeeChange(t.id, e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleFeeSave(t.id)}
                    autoFocus
                    min="1"
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => handleFeeSave(t.id)}>✓</button>
                  <button className="btn btn-outline btn-sm" onClick={() => setEditingFees((prev) => { const n = {...prev}; delete n[t.id]; return n; })}>✕</button>
                </>
              ) : (
                <div
                  className="tm-fee-input"
                  style={{ cursor: "pointer", userSelect: "none" }}
                  onClick={() => handleFeeChange(t.id, t.fee)}
                  title="Click to edit fee"
                >
                  {t.fee.toLocaleString()}
                </div>
              )}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
              <button
                className={`btn btn-sm ${t.active ? "btn-outline" : "btn-primary"}`}
                onClick={() => handleToggleActive(t.id, t.active)}
              >
                {t.active ? "Deactivate" : "Activate"}
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => setDeleteConfirm(t)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {tournaments.length === 0 && (
          <div className="empty-state">
            <div className="icon">🏆</div>
            <p>No tournaments yet. Add one above!</p>
          </div>
        )}
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>DELETE TOURNAMENT</h3>
            <p>
              Are you sure you want to delete <strong>{deleteConfirm.name}</strong>?
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-outline"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(deleteConfirm.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast toast={toast} />
    </div>
  );
}