import useInView from "../hooks/useInView";

export default function FocusSection() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-16
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      <div className="grid md:grid-cols-2 bg-white rounded-xl shadow overflow-hidden">
        {/* IMAGE */}
        <div className="h-64 md:h-auto">
          <img
            src="https://picsum.photos/800/600?random=31"
            alt="Fokus Utama"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="p-8 flex flex-col justify-center">
          <span className="text-xs font-bold text-red-600 uppercase mb-2">
            Fokus
          </span>

          <h2 className="text-2xl font-extrabold mb-3">
            Piala Asia 2026: Peluang Timnas Indonesia
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            Liputan khusus, analisis kekuatan lawan, dan persiapan Timnas
            Indonesia menuju Piala Asia 2026.
          </p>

          <button className="w-fit px-5 py-2 bg-red-600 text-white text-sm font-semibold rounded hover:bg-red-700 transition">
            Lihat Liputan Khusus →
          </button>
        </div>
      </div>
    </section>
  );
}
