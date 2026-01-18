import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../services/firebase";
import { Link } from "react-router-dom";

export default function Home() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "news"),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setNews(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  if (news.length === 0) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-sky-100">
      {/* HEADER */}
      <header className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">SportNews</h1>
          <nav className="flex gap-6 text-sm text-gray-600">
            <span className="font-semibold text-black">Sports</span>
            <span>Football</span>
            <span>Basket</span>
            <span>MotoGP</span>
            <span>Badminton</span>
          </nav>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6">

        {/* FEATURED (BESAR KIRI) */}
        <Link
          to={`/berita/${news[0].id}`}
          className="col-span-12 lg:col-span-6 bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
        >
          <img
            src={news[0].imageUrl}
            alt={news[0].title}
            className="h-80 w-full object-cover"
          />
          <div className="p-6">
            <span className="text-xs text-blue-600 font-semibold">
              {news[0].category}
            </span>
            <h2 className="text-2xl font-bold mt-2">
              {news[0].title}
            </h2>
          </div>
        </Link>

        {/* KANAN ATAS (2 CARD KECIL) */}
        <div className="col-span-12 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {news.slice(1, 3).map(n => (
            <Link
              key={n.id}
              to={`/berita/${n.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
            >
              <img
                src={n.imageUrl}
                alt={n.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <span className="text-xs text-gray-500">
                  {n.category}
                </span>
                <h3 className="font-semibold mt-1 line-clamp-2">
                  {n.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* GRID TENGAH */}
        {news.slice(3, 6).map(n => (
          <Link
            key={n.id}
            to={`/berita/${n.id}`}
            className="col-span-12 sm:col-span-6 lg:col-span-4 bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <img
              src={n.imageUrl}
              alt={n.title}
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <span className="text-xs text-gray-500">
                {n.category}
              </span>
              <h3 className="font-semibold mt-1 line-clamp-2">
                {n.title}
              </h3>
            </div>
          </Link>
        ))}

        {/* CARD LEBAR BAWAH */}
        {news[6] && (
          <Link
            to={`/berita/${news[6].id}`}
            className="col-span-12 bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className="grid md:grid-cols-2">
              <img
                src={news[6].imageUrl}
                alt={news[6].title}
                className="h-64 w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-center">
                <span className="text-xs text-red-600 font-semibold">
                  {news[6].category}
                </span>
                <h2 className="text-2xl font-bold mt-2">
                  {news[6].title}
                </h2>
              </div>
            </div>
          </Link>
        )}

      </main>
    </div>
  );
}
