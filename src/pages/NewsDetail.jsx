import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { useParams, Link } from "react-router-dom";

export default function NewsDetail() {
  const { id } = useParams();
  const [news, setNews] = useState(null);

  useEffect(() => {
    const load = async () => {
      const ref = doc(db, "news", id);
      const snap = await getDoc(ref);
      if (snap.exists()) setNews(snap.data());
    };
    load();
  }, [id]);

  if (!news) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-3xl mx-auto p-4">
          <Link to="/" className="text-sm text-blue-600">← Kembali</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 bg-white mt-4 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-4">{news.title}</h1>

        {news.imageUrl && (
          <img
            src={news.imageUrl}
            alt={news.title}
            className="w-full rounded-xl mb-6"
          />
        )}

        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: news.content }}
        />
      </main>
    </div>
  );
}
