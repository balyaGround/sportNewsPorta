import useInView from "../hooks/useInView";
import { Link } from "react-router-dom";

/* ================= DUMMY DATA ================= */
const editorsPick = {
  main: {
    title: "Timnas Indonesia di Ambang Sejarah Baru Asia Tenggara",
    excerpt:
      "Analisis mendalam kekuatan tim, peluang juara, dan tantangan terbesar yang akan dihadapi Timnas Indonesia.",
    image: "https://picsum.photos/800/500?random=501",
    slug: "/news/timnas-di-ambang-sejarah",
    category: "Sepak Bola",
  },
  others: [
    {
      title: "Strategi Pelatih Jelang Laga Penentuan",
      image: "https://picsum.photos/400/250?random=502",
      slug: "/news/strategi-pelatih",
      category: "Sepak Bola",
    },
    {
      title: "Pemain Kunci yang Bisa Jadi Pembeda",
      image: "https://picsum.photos/400/250?random=503",
      slug: "/news/pemain-kunci",
      category: "Analisis",
    },
    {
      title: "Rekam Jejak Lawan di Turnamen Besar",
      image: "https://picsum.photos/400/250?random=504",
      slug: "/news/rekam-jejak-lawan",
      category: "Internasional",
    },
  ],
};

export default function EditorsPickSection() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-16
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <span className="px-3 py-1 text-xs font-bold bg-red-600 text-white rounded">
          Pilihan Redaksi
        </span>
        <h2 className="text-xl font-bold">Editor’s Pick</h2>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN PICK */}
        <Link
          to={editorsPick.main.slug}
          className="lg:col-span-2 group bg-white rounded-xl shadow overflow-hidden hover:shadow-xl transition"
        >
          <div className="overflow-hidden">
            <img
              src={editorsPick.main.image}
              alt={editorsPick.main.title}
              loading="lazy"
              className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="p-6">
            <span className="text-xs font-semibold text-red-600 uppercase">
              {editorsPick.main.category}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight group-hover:text-red-600 transition-colors">
              {editorsPick.main.title}
            </h3>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              {editorsPick.main.excerpt}
            </p>
          </div>
        </Link>

        {/* SIDE PICKS */}
        <div className="flex flex-col gap-4">
          {editorsPick.others.map((item, i) => (
            <Link
              key={i}
              to={item.slug}
              className="group flex gap-4 bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-28 h-24 object-cover"
              />

              <div className="p-3 flex flex-col justify-center">
                <span className="text-xs font-semibold text-red-600 uppercase">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold leading-snug group-hover:text-red-600 transition-colors">
                  {item.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
