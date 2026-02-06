import useInView from "../hooks/useInView";

const popular = [
  "Gaji Pemain Termahal Liga 1",
  "Klasemen Terbaru Liga Inggris",
  "5 Transfer Termahal Musim Ini",
  "Drama VAR di Final Turnamen",
  "Pemain Muda Paling Bersinar",
];

export default function PopularSection() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`max-w-7xl mx-auto px-4 mt-14
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
    >
      <h2 className="text-xl font-bold mb-4 border-l-4 border-red-600 pl-3">
        Paling Dibaca
      </h2>

      <ol className="bg-white rounded-xl shadow divide-y">
        {popular.map((title, i) => (
          <li
            key={i}
            className="flex items-center gap-4 p-4 hover:bg-gray-50 transition"
          >
            <span className="text-2xl font-extrabold text-red-600">
              {i + 1}
            </span>
            <p className="font-medium leading-snug">{title}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
