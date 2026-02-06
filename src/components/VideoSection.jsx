import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";

/* ================= DUMMY VIDEO DATA ================= */
const dummyVideos = [
  {
    id: 1,
    title: "Highlight Gol Terbaik Timnas Indonesia",
    thumbnail: "https://picsum.photos/600/360?random=201",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 2,
    title: "Crash Paling Mengerikan MotoGP",
    thumbnail: "https://picsum.photos/600/360?random=202",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 3,
    title: "Behind The Scene Latihan Timnas",
    thumbnail: "https://picsum.photos/600/360?random=203",
    preview:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

export default function VideoSection() {
  const [ref, visible] = useInView();
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      {/* ================= SECTION ================= */}
      <section
        ref={ref}
        className={`max-w-7xl mx-auto px-4 mt-14
          transition-all duration-700
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
        `}
      >
        <h2 className="text-xl font-bold mb-4 border-l-4 border-red-600 pl-3">
          Video
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dummyVideos.map((v) => (
            <VideoCard key={v.id} video={v} onOpen={() => setActiveVideo(v)} />
          ))}
        </div>
      </section>

      {/* ================= MODAL ================= */}
      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  );
}

/* ================= VIDEO CARD ================= */
function VideoCard({ video, onOpen }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="group bg-white rounded-xl shadow overflow-hidden
                 hover:shadow-xl transition-all duration-300
                 hover:-translate-y-1 cursor-pointer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onOpen}
    >
      <div className="relative h-44 bg-black overflow-hidden">
        {/* PREVIEW VIDEO */}
        {hover ? (
          <video
            src={video.preview}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        )}

        {/* PLAY ICON */}
        {!hover && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 bg-red-600/90 rounded-full flex items-center justify-center text-white text-xl">
              ▶
            </div>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="font-semibold text-sm leading-snug group-hover:text-red-600 transition-colors">
          {video.title}
        </p>
      </div>
    </div>
  );
}

/* ================= VIDEO MODAL ================= */
function VideoModal({ video, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4">
      <div className="relative w-full max-w-3xl bg-black rounded-lg overflow-hidden">
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10
                     bg-black/70 text-white w-8 h-8
                     rounded-full flex items-center justify-center
                     hover:bg-red-600 transition"
        >
          ✕
        </button>

        {/* VIDEO PLAYER */}
        <video
          src={video.preview}
          controls
          autoPlay
          className="w-full max-h-[70vh] object-contain bg-black"
        />

        {/* TITLE */}
        <div className="p-4 bg-white">
          <p className="font-bold">{video.title}</p>
        </div>
      </div>
    </div>
  );
}
