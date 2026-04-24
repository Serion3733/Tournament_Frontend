import TournamentCard from "../components/TournamentCard";
import { useTournaments } from "../context/TournamentContext";

export default function Home() {
  const { activeTournaments } = useTournaments();

  return (
    <div className="page">
      <div className="page-header">
        <div className="label">Season 2025</div>
        <h1>UPCOMING TOURNAMENTS</h1>
        <p>Register for your sport. Pay securely. Compete.</p>
      </div>

      {activeTournaments.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🏆</div>
          <p>No active tournaments right now. Check back soon!</p>
        </div>
      ) : (
        <div className="tournaments-grid">
          {activeTournaments.map((t) => (
            <TournamentCard key={t.id} tournament={t} />
          ))}
        </div>
      )}
    </div>
  );
}