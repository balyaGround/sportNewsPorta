import useInView from "../hooks/useInView";

const dummyLatest = [
  "Timnas U-23 Menang Dramatis",
  "Pelatih Baru Resmi Diumumkan",
  "Hasil Lengkap Liga 1 Hari Ini",
  "Drama Penalti di Laga Besar",
  "Transfer Mengejutkan Pemain Bintang",
];

export default function LatestNewsSection() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-12
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
    >
      <h2 className="text-xl font-bold mb-4 border-l-4 border-red-600 pl-3">
        Berita Terkini
      </h2>

      <ul className="bg-white rounded-xl shadow divide-y">
        {dummyLatest.map((title, i) => (
          <li
            key={i}
            className="p-4 hover:bg-gray-50 transition cursor-pointer"
          >
            <p className="font-medium leading-snug">{title}</p>
            <span className="text-xs text-gray-500">{i + 1} jam lalu</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
