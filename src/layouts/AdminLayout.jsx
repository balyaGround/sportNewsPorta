import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

export default function AdminLayout({ title, children }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r">
        <div className="p-4 border-b">
          <h1 className="text-xl font-extrabold text-red-700">
            Portal Olahraga
          </h1>
        </div>

        <nav className="p-4 space-y-2 text-sm">
          <Link
            to="/admin/dashboard"
            className="block px-3 py-2 rounded hover:bg-red-50"
          >
            Dashboard
          </Link>

          <Link
            to="/admin/news"
            className="block px-3 py-2 rounded hover:bg-red-50"
          >
            Manajemen Berita
          </Link>

          <Link
            to="/admin/news/create"
            className="block px-3 py-2 rounded text-red-700 hover:bg-red-50 font-semibold"
          >
            + Tambah Berita
          </Link>

          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* CONTENT */}
      <main className="flex-1">
        <header className="bg-white px-6 py-4 border-b">
          <h2 className="text-2xl font-bold">{title}</h2>
        </header>

        <section className="p-6">{children}</section>
      </main>
    </div>
  );
}
