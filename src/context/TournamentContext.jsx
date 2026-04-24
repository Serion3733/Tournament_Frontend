import { createContext, useContext, useState, useEffect } from "react";

const TournamentContext = createContext(null);

const STORAGE_KEY = "tournament_config";

const DEFAULT_TOURNAMENTS = [
  {
    id: 1,
    name: "Cricket League",
    fee: 500,
    icon: "🏏",
    sport: "Cricket",
    maxTeams: 16,
    registered: 0,
    active: true,
  },
  {
    id: 2,
    name: "Football Cup",
    fee: 300,
    icon: "⚽",
    sport: "Football",
    maxTeams: 12,
    registered: 0,
    active: true,
  },
];

export function TournamentProvider({ children }) {
  const [tournaments, setTournaments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TOURNAMENTS;
    } catch {
      return DEFAULT_TOURNAMENTS;
    }
  });

  // Persist to localStorage on changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tournaments));
  }, [tournaments]);

  const updateTournament = (id, updates) => {
    setTournaments((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const addTournament = (tournament) => {
    const newT = {
      ...tournament,
      id: Date.now(),
      registered: 0,
      active: true,
    };
    setTournaments((prev) => [...prev, newT]);
  };

  const removeTournament = (id) => {
    setTournaments((prev) => prev.filter((t) => t.id !== id));
  };

  const activeTournaments = tournaments.filter((t) => t.active);

  return (
    <TournamentContext.Provider
      value={{
        tournaments,
        activeTournaments,
        updateTournament,
        addTournament,
        removeTournament,
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
}

export const useTournaments = () => useContext(TournamentContext);