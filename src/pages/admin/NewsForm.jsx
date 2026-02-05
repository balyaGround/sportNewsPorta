import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import {
  createNews,
  getNewsById,
  updateNews,
} from "../../services/news.service";
import { slugify } from "../../utils/slugify";
import { uploadImageToCloudinary } from "../../services/image.service";

export default function NewsForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    thumbnail: "",
    content: "",
    isHeadline: false,
  });

  useEffect(() => {
    if (!id) return;
    getNewsById(id).then((data) => data && setForm(data));
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "title" && { slug: slugify(value) }),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let thumbnailUrl = form.thumbnail;
    if (imageFile) {
      thumbnailUrl = await uploadImageToCloudinary(imageFile);
    }

    const payload = { ...form, thumbnail: thumbnailUrl };

    if (id) await updateNews(id, payload);
    else await createNews(payload);

    navigate("/admin/news");
  };

  return (
    <AdminLayout title={id ? "Edit Berita" : "Tambah Berita"}>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow max-w-4xl space-y-4"
      >
        <input
          name="title"
          placeholder="Judul Berita"
          className="w-full border px-3 py-2 rounded"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          value={form.slug}
          readOnly
          className="w-full border px-3 py-2 rounded bg-gray-100"
        />

        <select
          name="category"
          className="w-full border px-3 py-2 rounded"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">-- Pilih Kategori --</option>
          <option>Sepak Bola</option>
          <option>Basket</option>
          <option>MotoGP</option>
          <option>F1</option>
          <option>Badminton</option>
        </select>

        <input type="file" onChange={(e) => setImageFile(e.target.files[0])} />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isHeadline"
            checked={form.isHeadline}
            onChange={handleChange}
          />
          Jadikan Headline
        </label>

        <textarea
          name="content"
          placeholder="Isi berita..."
          className="w-full border px-3 py-2 h-40 rounded"
          value={form.content}
          onChange={handleChange}
          required
        />

        <button
          disabled={loading}
          className="bg-red-700 text-white px-6 py-2 rounded"
        >
          {loading ? "Menyimpan..." : "Simpan"}
        </button>
      </form>
    </AdminLayout>
  );
}
