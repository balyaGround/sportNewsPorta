import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Search,
  Menu,
  X,
} from "lucide-react";

const menus = [
  { label: "Sepak Bola", slug: "/category/sepakBola" },
  { label: "Badminton", slug: "/category/badminton" },
  { label: "Basket", slug: "/category/basket" },
  { label: "MotoGp", slug: "/category/motogp" },
  { label: "F1", slug: "/category//F1" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* LEFT MENU */}
          <nav className="hidden md:flex gap-8">
            {menus.map((m) => (
              <Link
                key={m.label}
                to={m.slug}
                className="text-sm font-bold uppercase tracking-wide hover:text-red-600 transition"
              >
                {m.label}
              </Link>
            ))}
          </nav>

          {/* LOGO (CENTER FEEL) */}
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            <span className="text-red-600">Sport</span>
            <span className="text-black">News</span>
            <span className="text-red-600">Porta</span>
          </Link>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-5">
            <Facebook size={18} className="cursor-pointer hover:text-red-600" />
            <Instagram
              size={18}
              className="cursor-pointer hover:text-red-600"
            />
            <Twitter size={18} className="cursor-pointer hover:text-red-600" />
            <Youtube size={18} className="cursor-pointer hover:text-red-600" />

            <Search size={20} className="cursor-pointer hover:text-red-600" />

            {/* HAMBURGER */}
            <button onClick={() => setOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* ================= DRAWER SPORTNEWSPORTA ================= */}
      {open && (
        <div className="fixed inset-0 z-[999] bg-black/40">
          <aside className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl animate-slideIn flex flex-col">
            {/* HEADER DRAWER */}
            <div className="flex items-center justify-between px-5 h-16 border-b shrink-0">
              <div className="text-lg font-extrabold">
                Sport<span className="text-red-600">News</span>Porta
              </div>
              <button onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>

            {/* ===== MENU (SCROLLABLE) ===== */}
            <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              <Link
                to="/about"
                className="block w-full text-lg font-semibold hover:text-red-600 transition"
              >
                Tentang Kami
              </Link>

              <Link
                to="/redaksi"
                className="block w-full text-lg font-semibold hover:text-red-600 transition"
              >
                Redaksi
              </Link>

              <Link
                to="/kontak"
                className="block w-full text-lg font-semibold hover:text-red-600 transition"
              >
                Kontak
              </Link>

              <Link
                to="/pedoman-media-siber"
                className="block w-full text-lg font-semibold hover:text-red-600 transition"
              >
                Pedoman Media Siber
              </Link>

              <Link
                to="/kebijakan-privasi"
                className="block w-full text-lg font-semibold hover:text-red-600 transition"
              >
                Kebijakan Privasi
              </Link>
            </nav>

            {/* ===== FOOTER SOCIAL (FIXED BOTTOM) ===== */}
            <div className="shrink-0 border-t bg-gray-900 py-4">
              <p className="text-center text-xs text-gray-400 mb-3">
                Ikuti SportNewsPorta
              </p>
              <div className="flex justify-center gap-8 text-white">
                <Facebook />
                <Instagram />
                <Twitter />
                <Youtube />
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
