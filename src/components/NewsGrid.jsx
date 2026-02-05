import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getLatestNews } from "../services/publicNews.service";

export default function NewsGrid() {
  const [list, setList] = useState([]);

  useEffect(() => {
    getLatestNews().then(setList);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {list.map((n) => (
        <Link
          key={n.id}
          to={`/news/${n.slug}`}
          className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
        >
          <img
            src={n.thumbnail}
            alt={n.title}
            className="h-48 w-full object-cover"
          />

          <div className="p-4">
            <span className="text-xs text-red-600 font-semibold">
              {n.category}
            </span>
            <h3 className="mt-2 font-bold leading-snug line-clamp-2">
              {n.title}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
