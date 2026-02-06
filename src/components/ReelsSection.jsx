import { useEffect, useRef, useState } from "react";
import useInView from "../hooks/useInView";

/* ================= DUMMY REELS ================= */
const dummyReels = [
  {
    id: 1,
    title: "Gol Spektakuler Timnas di Menit Akhir",
    cover: "https://picsum.photos/400/700?random=401",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 2,
    title: "Crash Mengerikan di Tikungan MotoGP",
    cover: "https://picsum.photos/400/700?random=402",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 3,
    title: "Reaksi Suporter Usai Gol Penentu",
    cover: "https://picsum.photos/400/700?random=403",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 4,
    title: "Voli Wanita Juara ASEAN Games 2026",
    cover: "https://picsum.photos/400/700?random=404",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 5,
    title: "Sejarah! Indonesia Raih Emas Sepak Bola",
    cover: "https://picsum.photos/400/700?random=405",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 6,
    title: "Hancur Hatiku Melihat dikau",
    cover: "https://picsum.photos/400/700?random=405",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 7,
    title: "Kondisi Lagi Gacor Ketua",
    cover: "https://picsum.photos/400/700?random=405",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 8,
    title: "Tor Monitor Ketua!!",
    cover: "https://picsum.photos/400/700?random=405",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

/* ================= HOME SECTION ================= */
export default function ReelsSection() {
  const [ref, visible] = useInView();
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  return (
    <>
      {/* ================= REELS HOME ================= */}
      <section
        ref={ref}
        className={`max-w-7xl mx-auto px-4 mt-16
          transition-all duration-700
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
        `}
      >
        <h2 className="text-xl font-bold mb-4 border-l-4 border-red-600 pl-3">
          Reels
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {dummyReels.map((r, i) => (
            <ReelCard
              key={r.id}
              reel={r}
              onClick={() => {
                setStartIndex(i);
                setOpen(true);
              }}
            />
          ))}
        </div>
      </section>

      {/* ================= MODAL ================= */}
      {open && (
        <ReelsModal
          reels={dummyReels}
          startIndex={startIndex}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

/* ================= REEL CARD ================= */
function ReelCard({ reel, onClick }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative min-w-[160px] h-[280px]
                 rounded-xl overflow-hidden bg-black
                 shadow hover:shadow-xl transition cursor-pointer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {hover ? (
        <video
          src={reel.video}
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

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

      {!hover && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-black text-xl">
            ▶
          </div>
        </div>
      )}

      <p className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
        {reel.title}
      </p>
    </div>
  );
}

/* ================= REELS MODAL ================= */
function ReelsModal({ reels, startIndex, onClose }) {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(startIndex);

  /* lock body scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  /* auto scroll ke reel klik */
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: startIndex * window.innerHeight,
        behavior: "instant",
      });
    }
  }, [startIndex]);

  /* autoplay hanya yang aktif */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          const video = entry.target.querySelector("video");

          if (entry.isIntersecting) {
            setActiveIndex(index);
            video?.play();
          } else {
            video?.pause();
          }
        });
      },
      { threshold: 0.6 },
    );

    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToIndex = (index) => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      top: index * window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50
                   text-white text-2xl"
      >
        ✕
      </button>

      {/* UP / DOWN CONTROLS */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        <button
          onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
          className="w-12 h-12 rounded-full
                     bg-black border-2 border-red-600
                     text-red-600 font-bold
                     flex items-center justify-center
                     hover:bg-red-600 hover:text-white
                     transition"
        >
          ▲
        </button>

        <button
          onClick={() =>
            scrollToIndex(Math.min(activeIndex + 1, reels.length - 1))
          }
          className="w-12 h-12 rounded-full
                     bg-black border-2 border-red-600
                     text-red-600 font-bold
                     flex items-center justify-center
                     hover:bg-red-600 hover:text-white
                     transition"
        >
          ▼
        </button>
      </div>

      {/* SCROLL CONTAINER */}
      <div
        ref={containerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory"
      >
        {reels.map((reel, i) => (
          <div
            key={reel.id}
            data-index={i}
            ref={(el) => (slideRefs.current[i] = el)}
            className="h-screen snap-start flex items-center justify-center relative"
          >
            {/* BLUR BACKGROUND */}
            <div
              className="absolute inset-0 bg-center bg-cover blur-xl opacity-40"
              style={{ backgroundImage: `url(${reel.cover})` }}
            />

            {/* VIDEO FRAME */}
            <div className="relative z-10 w-[360px] h-[640px] max-w-full bg-black rounded-xl overflow-hidden">
              <video
                src={reel.video}
                muted
                loop
                playsInline
                controls
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-sm font-semibold">{reel.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
