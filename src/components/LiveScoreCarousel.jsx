import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";

/* ================= DUMMY MATCHES ================= */
const initialMatches = [
  {
    id: 1,
    league: "AFF Championship 2026",
    status: "LIVE",
    minute: 80,
    home: {
      name: "Indonesia",
      logo: "https://flagcdn.com/w80/id.png",
      score: 5,
    },
    away: {
      name: "Thailand",
      logo: "https://flagcdn.com/w80/th.png",
      score: 0,
    },
  },
  {
    id: 2,
    league: "Premier League",
    status: "FT",
    minute: 90,
    home: {
      name: "Man United",
      logo: "https://static.cdnlogo.com/logos/m/25/manchester-united.svg",
      score: 4,
    },
    away: {
      name: "Arsenal",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
      score: 2,
    },
  },
  {
    id: 3,
    league: "Premier League",
    status: "HT",
    minute: 45,
    home: {
      name: "Liverpool",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
      score: 0,
    },
    away: {
      name: "Chelsea",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
      score: 2,
    },
  },
  {
    id: 4,
    league: "La Liga",
    status: "LIVE",
    minute: 72,
    home: {
      name: "Barcelona",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
      score: 2,
    },
    away: {
      name: "Real Madrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
      score: 6,
    },
  },
];

export default function LiveScoreCarousel() {
  const [ref, visible] = useInView();
  const [matches, setMatches] = useState(initialMatches);

  /* ===== fake realtime minute update ===== */
  useEffect(() => {
    const timer = setInterval(() => {
      setMatches((prev) =>
        prev.map((m) =>
          m.status === "LIVE" && m.minute < 90
            ? { ...m, minute: m.minute + 1 }
            : m,
        ),
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-16
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold border-l-4 border-red-600 pl-3">
          Live Scores
        </h2>
        <span className="text-xs text-gray-500">Update langsung</span>
      </div>

      {/* CAROUSEL */}
      <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
        {matches.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </section>
  );
}

/* ================= MATCH CARD ================= */
function MatchCard({ match }) {
  return (
    <div
      className="min-w-[260px] snap-start
                 bg-white rounded-xl shadow
                 hover:shadow-lg transition"
    >
      {/* LEAGUE + STATUS */}
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <span className="text-xs font-semibold text-gray-600">
          {match.league}
        </span>

        <StatusBadge status={match.status} />
      </div>

      {/* SCORE */}
      <div className="flex items-center justify-between px-4 py-5">
        {/* HOME */}
        <TeamBlock team={match.home} />

        {/* CENTER SCORE */}
        <div className="flex flex-col items-center">
          <div className="text-3xl font-extrabold">
            {match.home.score} : {match.away.score}
          </div>
          <span className="text-xs text-gray-500 mt-1">
            {match.status === "LIVE" ? `${match.minute}'` : match.status}
          </span>
        </div>

        {/* AWAY */}
        <TeamBlock team={match.away} />
      </div>
    </div>
  );
}

/* ================= TEAM ================= */
function TeamBlock({ team }) {
  return (
    <div className="flex flex-col items-center gap-2 w-1/3 min-w-0">
      <div className="w-10 h-10 flex items-center justify-center">
        <img
          src={team.logo}
          alt={team.name}
          className="max-w-full max-h-full scale-125 object-contain"
          loading="lazy"
        />
      </div>

      <span className="text-xs font-semibold text-center truncate w-full">
        {team.name}
      </span>
    </div>
  );
}

/* ================= STATUS BADGE ================= */
function StatusBadge({ status }) {
  if (status === "LIVE") {
    return (
      <span className="flex items-center gap-1 text-xs font-bold text-red-600">
        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
        LIVE
      </span>
    );
  }

  if (status === "HT") {
    return <span className="text-xs font-bold text-yellow-600">HT</span>;
  }

  return <span className="text-xs font-bold text-gray-500">FT</span>;
}
