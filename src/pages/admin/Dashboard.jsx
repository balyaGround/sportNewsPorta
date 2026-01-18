import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../services/firebase";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";

export default function Dashboard() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "news"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setNews(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Yakin mau hapus berita ini?");
    if (!ok) return;

    try {
      await deleteDoc(doc(db, "news", id));
      // realtime → list auto update
    } catch (err) {
      alert("Gagal hapus berita");
      console.error(err);
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Daftar Berita</h2>

        <Link
          to="/admin/new"
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
        >
          + Tambah Berita
        </Link>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="bg-white p-6 rounded-xl shadow">
          Loading berita...
        </div>
      )}

      {/* EMPTY */}
      {!loading && news.length === 0 && (
        <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">
          Belum ada berita
        </div>
      )}

      {/* LIST */}
      {!loading && news.length > 0 && (
        <div className="bg-white rounded-xl shadow divide-y">
          {news.map((n) => (
            <div
              key={n.id}
              className="p-4 flex justify-between items-center"
            >
              <div>
                <h4 className="font-semibold">{n.title}</h4>
                <p className="text-sm text-gray-500">{n.category}</p>
              </div>

              <div className="space-x-2">
                <Link
                  to={`/admin/edit/${n.id}`}
                  className="px-3 py-1 border rounded hover:bg-gray-100"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(n.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
