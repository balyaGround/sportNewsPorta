import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getLatestNews } from "../services/publicNews.service";
import NewsCardSkeleton from "./NewsCardSkeleton";
import useInView from "../hooks/useInView";

export default function NewsGrid() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ref, visible] = useInView();

  useEffect(() => {
    getLatestNews().then((res) => {
      setList(res);
      setLoading(false);
    });
  }, []);

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 sm:grid-cols-2 gap-6
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
    >
      {loading
        ? Array.from({ length: 4 }).map((_, i) => <NewsCardSkeleton key={i} />)
        : list.map((n) => (
            <Link key={n.id} to={`/news/${n.slug}`} className="group block">
              <article
                className="
                  bg-white rounded-xl overflow-hidden
                  shadow-sm hover:shadow-xl
                  transition-all duration-300
                  hover:-translate-y-1
                "
              >
                {/* LAZY IMAGE */}
                <img
                  src={n.thumbnail}
                  alt={n.title}
                  loading="lazy"
                  className="
                    h-48 w-full object-cover
                    transition-transform duration-500
                    group-hover:scale-105
                  "
                />

                <div className="p-4">
                  <span className="text-xs text-red-600 font-semibold uppercase">
                    {n.category}
                  </span>
                  <h3 className="mt-2 font-bold leading-snug line-clamp-2 group-hover:text-red-600 transition-colors">
                    {n.title}
                  </h3>
                </div>
              </article>
            </Link>
          ))}
    </div>
  );
}
