export default function DummyAds({ height = 280, variant = "display" }) {
  return (
    <div className="my-6">
      <div
        className="relative w-full rounded-lg border border-gray-200 bg-gray-50 overflow-hidden"
        style={{ height }}
      >
        {/* LABEL */}
        <span className="absolute top-1 left-2 text-[10px] text-gray-400 uppercase">
          Iklan
        </span>

        {/* CONTENT */}
        <div className="h-full flex items-center justify-center">
          {variant === "display" && (
            <div className="text-center px-4">
              <p className="text-sm font-semibold text-gray-700">
                Pasang Iklan di SportNewsPorta
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Jangkau pembaca olahraga aktif setiap hari
              </p>
              <button className="mt-3 px-4 py-1.5 text-xs rounded bg-red-600 text-white">
                Pasang Iklan
              </button>
            </div>
          )}

          {variant === "native" && (
            <div className="flex gap-4 items-center px-6">
              <div className="w-16 h-16 bg-gray-300 rounded" />
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Brand Olahraga Terpercaya
                </p>
                <p className="text-xs text-gray-500">
                  Promo eksklusif untuk penggemar bola
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
