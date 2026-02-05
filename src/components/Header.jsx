import { Link } from "react-router-dom";

const categories = ["Sepak Bola", "Basket", "MotoGP", "F1", "Badminton"];

export default function Header() {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <span className="text-2xl font-extrabold text-red-600 tracking-tight">
            SportNewsPorta
          </span>
        </Link>

        {/* CATEGORY NAV */}
        <nav className="flex gap-6">
          {categories.map((cat) => (
            <button
              key={cat}
              className="text-sm font-semibold text-gray-700 hover:text-red-600 transition"
            >
              {cat}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
