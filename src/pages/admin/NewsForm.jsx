import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";

import { db } from "../../services/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function NewsForm() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Sepak Bola");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  // TipTap Editor
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
  });

  const handleSubmit = async () => {
    if (!title || !editor?.getText().trim()) {
      alert("Judul dan isi berita wajib diisi");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "news"), {
        title,
        category,
        content: editor.getHTML(), // simpan HTML
        imageUrl: imageUrl || "",  // link gambar
        createdAt: serverTimestamp(),
      });

      alert("Berita berhasil disimpan");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan berita");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="bg-white p-6 rounded-xl shadow max-w-3xl mx-auto">
        <h2 className="text-xl font-bold mb-6">Tambah Berita</h2>

        {/* JUDUL */}
        <input
          className="w-full mb-4 p-3 border rounded-lg"
          placeholder="Judul Berita"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* KATEGORI */}
        <select
          className="w-full mb-4 p-3 border rounded-lg"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Sepak Bola</option>
          <option>Basket</option>
          <option>MotoGP</option>
          <option>Badminton</option>
        </select>

        {/* LINK GAMBAR */}
        <input
          className="w-full mb-4 p-3 border rounded-lg"
          placeholder="Link gambar (https://...)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        {/* PREVIEW GAMBAR */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Preview"
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="mb-6 rounded-lg max-h-64 object-cover"
          />
        )}

        {/* RICH TEXT */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Isi Berita</label>

          <div className="border rounded-lg">
            <div className="flex gap-2 p-2 border-b bg-gray-50">
              <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className="px-2 py-1 border rounded text-sm"
              >
                Bold
              </button>
              <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className="px-2 py-1 border rounded text-sm"
              >
                Italic
              </button>
              <button
                onClick={() =>
                  editor.chain().focus().toggleBulletList().run()
                }
                className="px-2 py-1 border rounded text-sm"
              >
                List
              </button>
            </div>

            <EditorContent
              editor={editor}
              className="p-3 min-h-[200px] focus:outline-none"
            />
          </div>
        </div>

        {/* ACTION */}
        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </button>

          <button
            onClick={() => navigate("/admin")}
            className="border px-6 py-2 rounded-lg"
          >
            Batal
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
