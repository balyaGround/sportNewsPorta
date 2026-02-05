import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHeadlineNews } from "../services/publicNews.service";

export default function HeroNews() {
  const [news, setNews] = useState(null);

  useEffect(() => {
    getHeadlineNews().then(setNews);
  }, []);

  if (!news) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 mt-6">
      <Link to={`/news/${news.slug}`} className="group block">
        <div className="relative h-[420px] rounded-xl overflow-hidden">
          <img
            src={news.thumbnail}
            alt={news.title}
            className="w-full h-full object-cover group-hover:scale-105 transition"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* TEXT */}
          <div className="absolute bottom-0 p-6 text-white max-w-3xl">
            <span className="inline-block bg-red-600 px-3 py-1 text-xs font-semibold rounded mb-3">
              HEADLINE
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              {news.title}
            </h1>
          </div>
        </div>
      </Link>
    </section>
  );
}
