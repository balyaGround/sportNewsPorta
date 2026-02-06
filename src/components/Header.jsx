import { Link, useLocation } from "react-router-dom";

const categories = [
  { label: "Sepak Bola", slug: "sepak-bola" },
  { label: "Basket", slug: "basket" },
  { label: "MotoGP", slug: "motogp" },
  { label: "F1", slug: "f1" },
  { label: "Badminton", slug: "badminton" },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* ================= LOGO ================= */}
        <Link to="/" className="flex items-center gap-3">
          <span className="text-2xl font-extrabold text-red-600 tracking-tight">
            SportNewsPorta
          </span>
        </Link>

        {/* ================= CATEGORY NAV ================= */}
        <nav className="hidden md:flex gap-6">
          {categories.map((cat) => {
            const isActive = location.pathname === `/category/${cat.slug}`;

            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className={`text-sm font-semibold transition relative
                  ${
                    isActive
                      ? "text-red-600"
                      : "text-gray-700 hover:text-red-600"
                  }`}
              >
                {cat.label}

                {/* underline active ala portal berita */}
                {isActive && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-red-600"></span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
