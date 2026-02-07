import Header from "../components/Header";
import HeroNews from "../components/HeroNews";
import NewsGrid from "../components/NewsGrid";
import TrendingSidebar from "../components/TrendingSidebar";
import Footer from "../components/Footer";
import ReelsSection from "../components/ReelsSection";
import LiveScoreWidget from "../components/LiveScoreWidget";
import LatestNewsSection from "../components/LatestNewsSection";
import CategoryStrip from "../components/CategoryStrip";
import VideoSection from "../components/VideoSection";
import FocusSection from "../components/FocusSection";
import PopularSection from "../components/PopularSection";
import BreakingNewsBar from "../components/BreakingNewsBar";
import LiveScoreCarousel from "../components/LiveScoreCarousel";
import EditorsPickSection from "../components/EditorsPickSection";
import NewsletterCTA from "../components/NewsletterCTA";
import DummyAds from "../components/DummyAds";
export default function Home() {
  return (
    <>
      {/* ================= HEADER ================= */}
      <Header />
      <BreakingNewsBar />
      <DummyAds height={280} />

      {/* ================= MAIN CONTENT ================= */}
      <main className="bg-gray-50 pb-12">
        {/* ===== HERO / TOP STORY ===== */}
        <HeroNews />

        {/* ===== GRID UTAMA (BERITA + TRENDING) ===== */}
        <section className="max-w-7xl mx-auto px-4 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NewsGrid />
          </div>

          <TrendingSidebar />
        </section>

        {/* ===== SECTION TAMBAHAN (MENIRU ASTRO AWANI) ===== */}

        {/* Berita Terkini (timeline) */}
        <LatestNewsSection />
        <EditorsPickSection />
        {/* Strip Kategori Horizontal */}
        <CategoryStrip />

        {/* Video / Multimedia */}
        <VideoSection />
        <ReelsSection />

        <LiveScoreWidget />
        <LiveScoreCarousel />
        {/* Fokus / Highlight Topic */}
        <FocusSection />

        {/* Paling Dibaca */}
        <PopularSection />
        <NewsletterCTA />
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />
    </>
  );
}
