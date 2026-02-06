import { Link } from "react-router-dom";

export default function NewsCard() {
  return (
    <Link to="/news/timnas-menang-dramatis" className="group block">
      <article
        className="
          bg-white rounded-lg overflow-hidden
          shadow-sm hover:shadow-xl
          transition-all duration-300 ease-out
          hover:-translate-y-1
          animate-fadeUp
        "
      >
        {/* IMAGE */}
        <div className="overflow-hidden">
          <img
            src="https://picsum.photos/400/250"
            className="
              w-full h-48 object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
            alt=""
          />
        </div>

        {/* CONTENT */}
        <div className="p-4">
          <span className="text-xs font-bold text-red-700 uppercase tracking-wide">
            Basket
          </span>

          <h3
            className="
              mt-1 font-bold leading-snug
              group-hover:text-red-600
              transition-colors duration-200
            "
          >
            Klub besar resmi umumkan pelatih baru
          </h3>

          <p className="text-xs text-gray-500 mt-2">2 jam lalu</p>
        </div>
      </article>
    </Link>
  );
}
