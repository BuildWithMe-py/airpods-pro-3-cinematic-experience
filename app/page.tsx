import BuySection from "./_components/airpods/BuySection";
import FeaturesSection from "./_components/airpods/FeaturesSection";
import ScrollSequence from "./_components/airpods/ScrollSequence";
import SiteNav from "./_components/airpods/SiteNav";

export default function Home() {
  return (
    <>
      <SiteNav />

      <main className="flex-1 bg-black">
        {/* Full-screen 5-chapter scroll-driven product sequence (Assembled -> Exploded -> Reassembled) */}
        <ScrollSequence />

        {/* Dedicated Buy Section — Scroll-revealed editorial product showcase & purchase experience */}
        <BuySection />

        {/* Dedicated Features Section — Verified Apple-inspired editorial feature storytelling */}
        <FeaturesSection />
      </main>

      <footer className="border-t border-white/[0.06] bg-black px-6 py-10 md:px-12">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-4 text-[0.75rem] text-[var(--text-footnote)] sm:flex-row sm:items-center">
          <span className="font-medium text-[var(--text-heading-secondary)]">
            AirPods Pro 3
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <span>Feature availability may vary by region.</span>
            <span>Product imagery shown is illustrative.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
