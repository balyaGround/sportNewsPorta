import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import { getAllNews, deleteNews } from "../../services/news.service";

export default function NewsList() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    getAllNews().then(setNews);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus berita ini?")) return;
    await deleteNews(id);
    setNews(news.filter((n) => n.id !== id));
  };

  return (
    <AdminLayout title="Manajemen Berita">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold">Daftar Berita</h3>

        <Link
          to="/admin/news/create"
          className="bg-red-700 text-white px-4 py-2 rounded text-sm"
        >
          + Tambah Berita
        </Link>
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Judul</th>
              <th>Kategori</th>
              <th>Views</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {news.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{item.title}</td>
                <td>{item.category}</td>
                <td>{item.views || 0}</td>
                <td className="space-x-3">
                  <Link
                    to={`/admin/news/edit/${item.id}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
