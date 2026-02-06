import { Link } from "react-router-dom";

const breakingNews = [
  "Timnas Indonesia lolos ke final Piala Asia 2026",
  "Transfer mengejutkan jelang penutupan bursa pemain",
  "Drama VAR warnai laga big match Liga 1",
  "Pebalap Indonesia raih podium di MotoGP Asia",
];

export default function BreakingNewsBar() {
  return (
    <div className="bg-red-600 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 h-10 flex items-center gap-4">
        {/* LABEL */}
        <span className="bg-white text-red-600 font-bold text-xs px-3 py-1 rounded">
          BREAKING
        </span>

        {/* MARQUEE */}
        <div className="relative flex-1 overflow-hidden">
          <div className="whitespace-nowrap animate-marquee flex gap-12">
            {breakingNews.map((news, i) => (
              <Link
                key={i}
                to="#"
                className="text-sm font-medium hover:underline"
              >
                {news}
              </Link>
            ))}

            {/* duplikat biar looping halus */}
            {breakingNews.map((news, i) => (
              <Link
                key={`dup-${i}`}
                to="#"
                className="text-sm font-medium hover:underline"
              >
                {news}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
