import { useState } from "react";
import useInView from "../hooks/useInView";

const dummyReels = [
  {
    id: 1,
    title: "Gol Spektakuler Timnas di Menit Akhir",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=301",
  },
  {
    id: 2,
    title: "Crash Mengerikan di Tikungan MotoGP",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=302",
  },
  {
    id: 3,
    title: "Reaksi Suporter di Stadion",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=303",
  },
  {
    id: 4,
    title: "Crash Mengerikan di Tikungan MotoGP",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=304",
  },
  {
    id: 5,
    title: "Indonesia Juara SeaGames 2026",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=304",
  },
  {
    id: 6,
    title: "Sejarah Tercipta Medali Emas Terbanyak Olimpiade",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=304",
  },
  {
    id: 7,
    title: "Behind The Scene Pemain Masuk Lapangan",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    cover: "https://picsum.photos/400/700?random=304",
  },
];

export default function ReelsSection() {
  const [ref, visible] = useInView();
  const [active, setActive] = useState(null);

  return (
    <>
      {/* ================= SECTION ================= */}
      <section
        ref={ref}
        className={`max-w-7xl mx-auto px-4 mt-16
          transition-all duration-700
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
        `}
      >
        {/* TITLE */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold border-l-4 border-red-600 pl-3">
            Reels
          </h2>
        </div>

        {/* HORIZONTAL SCROLL */}
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {dummyReels.map((r) => (
            <ReelCard key={r.id} reel={r} onClick={() => setActive(r)} />
          ))}
        </div>
      </section>

      {/* ================= MODAL ================= */}
      {active && <ReelModal reel={active} onClose={() => setActive(null)} />}
    </>
  );
}

/* ================= CARD ================= */
function ReelCard({ reel, onClick }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative min-w-[160px] max-w-[160px] h-[280px]
                 rounded-xl overflow-hidden bg-black
                 shadow hover:shadow-xl transition cursor-pointer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {/* PREVIEW */}
      {hover ? (
        <video
          src={reel.preview}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={reel.cover}
          alt={reel.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      )}

      {/* GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* PLAY ICON */}
      {!hover && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-black text-xl">
            ▶
          </div>
        </div>
      )}

      {/* TITLE */}
      <p className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white leading-snug">
        {reel.title}
      </p>
    </div>
  );
}

/* ================= MODAL ================= */
function ReelModal({ reel, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-2xl"
      >
        ✕
      </button>

      <div className="w-[360px] max-w-full h-[640px] bg-black rounded-xl overflow-hidden">
        <video
          src={reel.preview}
          controls
          autoPlay
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
