import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { db } from "../services/firebase";
import { incrementViews } from "../services/news.service";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import DummyAds from "../components/DummyAds";
import Header from "../components/Header";
import TrendingSidebar from "../components/TrendingSidebar";
import Footer from "../components/Footer";

/* ================= DUMMY RELATED ================= */
const dummyRelated = [
  {
    id: 1,
    title: "5 Fakta Menarik Jelang Laga Timnas",
    slug: "#",
  },
  {
    id: 2,
    title: "Strategi Baru Pelatih Timnas Indonesia",
    slug: "#",
  },
  {
    id: 3,
    title: "Pemain Muda yang Patut Dinantikan",
    slug: "#",
  },
];

export default function NewsDetail() {
  const { slug } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const hasIncremented = useRef(false);

  const currentUrl = window.location.href;

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    const load = async () => {
      const q = query(
        collection(db, "news"),
        where("slug", "==", slug),
        limit(1),
      );

      const snap = await getDocs(q);

      if (!snap.empty) {
        const docSnap = snap.docs[0];
        const data = { id: docSnap.id, ...docSnap.data() };
        setNews(data);

        if (!hasIncremented.current) {
          incrementViews(docSnap.id);
          hasIncremented.current = true;
        }
      }

      setLoading(false);
    };

    load();
  }, [slug]);

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!news) {
    return <div className="p-10 text-center">Berita tidak ditemukan</div>;
  }

  return (
    <>
      <Header />

      <main className="bg-gray-50 pb-16">
        <section className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* ================= ARTICLE ================= */}
          <article className="lg:col-span-2 bg-white rounded shadow p-6">
            {/* Breadcrumb */}
            <div className="text-xs text-gray-500 mb-3">
              <Link to="/" className="hover:underline">
                Home
              </Link>
              {" / "}
              <span className="font-medium text-gray-700">
                {news.category || "Berita"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
              {news.title}
            </h1>
            <DummyAds height={250} />
            {/* Meta */}
            <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-6">
              <span>✍️ {news.author || "Redaksi SportNewsPorta"}</span>
              <span>
                🕒{" "}
                {news.createdAt?.toDate
                  ? news.createdAt.toDate().toLocaleString("id-ID")
                  : "—"}
              </span>
              <span>👁️ {news.views || 0} views</span>
            </div>

            {/* SHARE BUTTON */}
            <div className="flex gap-3 mb-6">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  news.title + " " + currentUrl,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-green-500 text-white text-xs rounded hover:bg-green-600"
              >
                WhatsApp
              </a>

              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  news.title,
                )}&url=${currentUrl}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-black text-white text-xs rounded hover:opacity-80"
              >
                X
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
              >
                Facebook
              </a>
            </div>

            {/* Thumbnail */}
            {news.thumbnail && (
              <img
                src={news.thumbnail}
                alt={news.title}
                className="w-full rounded-lg mb-8"
              />
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {news.content}
              </ReactMarkdown>
            </div>

            {/* RELATED NEWS */}
            <div className="mt-12 border-t pt-6">
              <h3 className="text-lg font-bold mb-4 border-l-4 border-red-600 pl-3">
                Berita Terkait
              </h3>

              <ul className="space-y-3">
                {dummyRelated.map((r) => (
                  <li key={r.id}>
                    <Link
                      to={r.slug}
                      className="font-medium hover:text-red-600"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* ================= SIDEBAR ================= */}
          <aside>
            <TrendingSidebar />
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}
