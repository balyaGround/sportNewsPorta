import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";

/* ================= DUMMY MATCH ================= */
const initialMatch = {
  league: "AFF Championship 2026",
  status: "LIVE",
  minute: 67,
  home: {
    name: "Indonesia",
    logo: "https://flagcdn.com/w80/id.png",
    score: 2,
  },
  away: {
    name: "Thailand",
    logo: "https://flagcdn.com/w80/th.png",
    score: 1,
  },
};

export default function LiveScoreWidget() {
  const [ref, visible] = useInView();
  const [match, setMatch] = useState(initialMatch);

  /* fake realtime update */
  useEffect(() => {
    const timer = setInterval(() => {
      setMatch((prev) => ({
        ...prev,
        minute: prev.minute < 90 ? prev.minute + 1 : prev.minute,
      }));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-14
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      <div className="bg-white rounded-xl shadow overflow-hidden">
        {/* HEADER */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div>
            <p className="text-xs font-semibold text-gray-500">
              {match.league}
            </p>
          </div>

          <span className="flex items-center gap-2 text-xs font-bold text-red-600">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            LIVE
          </span>
        </div>

        {/* SCORE */}
        <div className="flex items-center justify-between px-6 py-6">
          {/* HOME */}
          <div className="flex flex-col items-center gap-2 w-1/3">
            <img
              src={match.home.logo}
              alt={match.home.name}
              className="w-12 h-12 object-contain"
            />
            <p className="text-sm font-semibold">{match.home.name}</p>
          </div>

          {/* SCORE CENTER */}
          <div className="flex flex-col items-center">
            <div className="text-4xl font-extrabold tracking-wide">
              {match.home.score} <span className="mx-2">:</span>{" "}
              {match.away.score}
            </div>
            <p className="text-xs text-gray-500 mt-1">{match.minute}'</p>
          </div>

          {/* AWAY */}
          <div className="flex flex-col items-center gap-2 w-1/3">
            <img
              src={match.away.logo}
              alt={match.away.name}
              className="w-12 h-12 object-contain"
            />
            <p className="text-sm font-semibold">{match.away.name}</p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="bg-gray-50 px-4 py-3 text-center">
          <span className="text-xs text-gray-600">
            Live Score powered by SportNewsPorta
          </span>
        </div>
      </div>
    </section>
  );
}
