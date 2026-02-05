import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { db } from "../services/firebase";
import { incrementViews } from "../services/news.service";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function NewsDetail() {
  const { slug } = useParams(); // ✅ slug, BUKAN id
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const hasIncremented = useRef(false);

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

  if (loading) return <div className="p-6">Loading...</div>;
  if (!news) return <div className="p-6">Berita tidak ditemukan</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-3xl mx-auto p-4">
          <Link to="/" className="text-sm text-blue-600">
            ← Kembali
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 bg-white mt-4 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-4">{news.title}</h1>

        {news.thumbnail && (
          <img
            src={news.thumbnail}
            alt={news.title}
            className="w-full rounded-xl mb-6"
          />
        )}

        <article className="prose max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {news.content}
          </ReactMarkdown>
        </article>
      </main>
    </div>
  );
}
