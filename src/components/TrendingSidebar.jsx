import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTrendingNews } from "../services/publicNews.service";

export default function TrendingSidebar() {
  const [list, setList] = useState([]);

  useEffect(() => {
    getTrendingNews().then(setList);
  }, []);

  return (
    <aside className="bg-white rounded-xl p-4 shadow-sm">
      <h2 className="font-bold text-lg mb-4">🔥 Trending</h2>

      <div className="space-y-4">
        {list.map((n, i) => (
          <Link key={n.id} to={`/news/${n.slug}`} className="flex gap-3">
            <span className="text-red-600 font-extrabold">{i + 1}</span>
            <p className="text-sm leading-snug line-clamp-2">{n.title}</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
