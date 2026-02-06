import useInView from "../hooks/useInView";

export default function NewsletterCTA() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-20
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      <div className="bg-gradient-to-r from-black to-gray-900 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
        {/* LEFT */}
        <div className="text-white max-w-xl">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
            Jangan Ketinggalan Berita Olahraga Terpenting
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            Update cepat, analisis tajam, dan liputan eksklusif langsung ke
            email kamu. Dipilih langsung oleh redaksi SportNewsPorta.
          </p>
        </div>

        {/* RIGHT */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full md:w-auto flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            required
            placeholder="Masukkan email kamu"
            className="px-4 py-3 rounded-lg w-full sm:w-72
                       text-sm focus:outline-none"
          />

          <button
            type="submit"
            className="px-6 py-3 rounded-lg
                       bg-red-600 text-white font-semibold
                       hover:bg-red-700 transition"
          >
            Berlangganan
          </button>

          <p className="text-xs text-gray-400 mt-2 sm:mt-0 sm:ml-2 self-center">
            Gratis • Tanpa spam • Bisa berhenti kapan saja
          </p>
        </form>
      </div>
    </section>
  );
}
