import Header from "../components/Header";
import HeroNews from "../components/HeroNews";
import NewsGrid from "../components/NewsGrid";
import TrendingSidebar from "../components/TrendingSidebar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="bg-gray-50 pb-12">
        <HeroNews />

        <section className="max-w-7xl mx-auto px-4 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NewsGrid />
          </div>
          <TrendingSidebar />
        </section>
      </main>

      <Footer />
    </>
  );
}
