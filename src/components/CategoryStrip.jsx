const categories = ["Sepak Bola", "Basket", "MotoGP", "Formula 1", "Badminton"];

export default function CategoryStrip() {
  return (
    <section className="bg-white mt-12 border-y">
      <div className="max-w-7xl mx-auto px-4 py-4 flex gap-4 overflow-x-auto">
        {categories.map((cat) => (
          <div
            key={cat}
            className="whitespace-nowrap px-4 py-2 bg-gray-100 rounded-full text-sm font-medium hover:bg-red-600 hover:text-white cursor-pointer"
          >
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
}
