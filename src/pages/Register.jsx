import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { registerUser, createOrder, verifyPayment } from "../services/api";
import { useTournaments } from "../context/TournamentContext";

const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY;

export default function Register() {
  const location = useLocation();
  const navigate = useNavigate();
  const { activeTournaments } = useTournaments();

  const preSelected =
    location.state?.tournament || activeTournaments[0]?.name || "";

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    tournament: preSelected,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedTournament = activeTournaments.find(
    (t) => t.name === form.tournament
  );
  const selectedFee = selectedTournament?.fee || 0;

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const regRes = await registerUser(form);
      const registration = regRes.data;

      const orderRes = await createOrder(selectedFee);
      const order = orderRes.data;

      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: "INR",
        order_id: order.id,
        name: "Tournament Hub",
        description: form.tournament,
        theme: { color: "#e8ff47" },

        handler: async function (response) {
          try {
            await verifyPayment({
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
              signature: response.razorpay_signature,
              registrationId: String(registration.id),
              amount: String(selectedFee),
            });
            navigate("/success");
          } catch {
            setError("Payment verification failed. Please contact support.");
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false);
            setError("Payment was cancelled.");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (activeTournaments.length === 0) {
    return (
      <div className="form-page">
        <div className="empty-state">
          <div className="icon">🏆</div>
          <p>No active tournaments available right now.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="page-header" style={{ marginBottom: 32 }}>
        <div className="label">Secure Registration</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
          JOIN THE GAME
        </h1>
      </div>

      <div className="form-card">
        {error && (
          <div className="form-error">
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              placeholder="Your full name"
              required
              value={form.fullName}
              onChange={set("fullName")}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="email"
              placeholder="you@example.com"
              required
              value={form.email}
              onChange={set("email")}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              className="form-input"
              type="tel"
              placeholder="+91 98765 43210"
              required
              value={form.phone}
              onChange={set("phone")}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tournament</label>
            <select
              className="form-select"
              value={form.tournament}
              onChange={set("tournament")}
            >
              {activeTournaments.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.icon} {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-fee-display">
            <div>
              <div className="label" style={{ fontSize: 11, letterSpacing: "1px", color: "var(--text-muted)", marginBottom: 2 }}>
                ENTRY FEE
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                {selectedTournament?.name}
              </div>
            </div>
            <div className="amount">₹{selectedFee.toLocaleString()}</div>
          </div>

          <button
            type="submit"
            className="btn btn-primary form-submit btn-lg"
            disabled={loading || !selectedFee}
          >
            {loading ? (
              <>
                <span className="spinner" /> Processing…
              </>
            ) : (
              `Pay ₹${selectedFee.toLocaleString()} & Register`
            )}
          </button>
        </form>
      </div>

      <p style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "var(--text-muted)" }}>
        🔒 Secured by Razorpay. Your payment is encrypted.
      </p>
    </div>
  );
}