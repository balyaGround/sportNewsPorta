import useInView from "../hooks/useInView";
import { Link } from "react-router-dom";

const trending = [
  "Timnas Indonesia Cetak Sejarah",
  "Pelatih Asing Masuk Liga 1",
  "Hasil Lengkap NBA Hari Ini",
  "MotoGP: Drama di Tikungan Akhir",
  "Bintang Muda Jadi Sorotan",
];

export default function TrendingSidebar() {
  const [ref, visible] = useInView();

  return (
    <aside
      ref={ref}
      className={`bg-white rounded-xl shadow p-5
        sticky top-28
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
    >
      <h3 className="font-bold mb-4 border-l-4 border-red-600 pl-3">
        Trending
      </h3>

      <ul className="space-y-4">
        {trending.map((title, i) => (
          <li key={i}>
            <Link
              to="#"
              className="font-medium leading-snug hover:text-red-600 transition"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
