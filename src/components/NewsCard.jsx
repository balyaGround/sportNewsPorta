import { Link } from "react-router-dom";

export default function NewsCard() {
  return (
    <Link to="/news/timnas-menang-dramatis">
      <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
        <img
          src="https://picsum.photos/400/250"
          className="w-full h-48 object-cover"
          alt=""
        />
        <div className="p-4">
          <span className="text-xs font-bold text-red-700">
            BASKET
          </span>
          <h3 className="mt-1 font-bold leading-snug">
            Klub besar resmi umumkan pelatih baru
          </h3>
          <p className="text-xs text-gray-500 mt-2">
            2 jam lalu
          </p>
        </div>
      </article>
    </Link>
  );
}
