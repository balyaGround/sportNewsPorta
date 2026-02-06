import { useParams } from "react-router-dom";
import Header from "../components/Header";
import TrendingSidebar from "../components/TrendingSidebar";
import Footer from "../components/Footer";

/* ================= DUMMY DATA ================= */
const dummyCategoryNews = [
  {
    id: 1,
    title: "Timnas Indonesia Menang Dramatis di Menit Akhir",
    excerpt: "Gol penentu tercipta lewat skema bola mati...",
    time: "30 menit lalu",
  },
  {
    id: 2,
    title: "Pelatih Baru Janjikan Permainan Menyerang",
    excerpt: "Pendekatan taktik akan berubah signifikan...",
    time: "1 jam lalu",
  },
  {
    id: 3,
    title: "5 Pemain Muda yang Bersinar Musim Ini",
    excerpt: "Generasi baru mulai mendominasi...",
    time: "2 jam lalu",
  },
  {
    id: 4,
    title: "Jadwal Lengkap Liga 1 Pekan Ini",
    excerpt: "Big match akan tersaji di akhir pekan...",
    time: "3 jam lalu",
  },
];

export default function CategoryPage() {
  const { slug } = useParams();

  const categoryTitle = slug.replace("-", " ").toUpperCase();

  return (
    <>
      {/* ================= HEADER ================= */}
      <Header />

      {/* ================= MAIN ================= */}
      <main className="bg-gray-50 pb-12">
        {/* ===== CATEGORY HEADER ===== */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900">
              {categoryTitle}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Berita dan update terbaru seputar {categoryTitle.toLowerCase()}
            </p>
          </div>
        </section>

        {/* ===== CONTENT GRID ===== */}
        <section className="max-w-7xl mx-auto px-4 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ===== LEFT CONTENT ===== */}
          <div className="lg:col-span-2 space-y-6">
            {/* Featured News */}
            <div className="bg-white rounded shadow overflow-hidden">
              <div className="h-56 bg-gray-300 flex items-center justify-center">
                FEATURED IMAGE
              </div>
              <div className="p-5">
                <h2 className="text-xl font-bold mb-2">
                  Timnas Siap Hadapi Turnamen Besar
                </h2>
                <p className="text-gray-600 text-sm">
                  Persiapan intensif dilakukan jelang laga penting...
                </p>
              </div>
            </div>

            {/* News List */}
            {dummyCategoryNews.map((news) => (
              <div
                key={news.id}
                className="bg-white rounded shadow p-5 hover:bg-gray-50 cursor-pointer"
              >
                <h3 className="font-bold text-lg">{news.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{news.excerpt}</p>
                <span className="text-xs text-gray-400">{news.time}</span>
              </div>
            ))}
          </div>

          {/* ===== RIGHT SIDEBAR ===== */}
          <TrendingSidebar />
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />
    </>
  );
}
