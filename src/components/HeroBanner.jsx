export default function HeroBanner({ onNavigate }) {
  return (
    <section
      className="relative w-full flex before:absolute before:inset-0 before:z-0 before:bg-[url('/banner_2.png')] before:bg-cover before:opacity-50"
      aria-label="Bobo Cafe hero"
    >
      <div className="mx-auto grid w-[min(1120px,calc(100%-40px))] grid-cols-1 items-center gap-8 py-48 md:grid-cols-[1.1fr_0.9fr] z-10">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7c2a4]/[0.5] bg-[#f7efdf]/90 px-3 py-2 font-bold text-[12px] text-[var(--muted)]">
            Cute • Clean • Warm
          </div>
          <h1 className="mt-4 text-[clamp(40px,5vw,64px)] leading-[1.02] tracking-[-1.2px] text-[var(--text)]">
            Bobo Cafe
          </h1>
          <p className="max-w-[52ch] text-[24px] leading-7 font-semibold text-gray">
            A cozy little spot for fresh coffee, sweet pastries, and slow
            mornings. Come for a cup—stay for the vibe.
          </p>

          <div className="mt-16 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-[#c77d4a] px-5 py-2 font-bold text-white shadow-[0_10px_20px_rgba(199,125,74,0.25)] hover:shadow-[0_14px_26px_rgba(199,125,74,0.33)]"
              href="#menu"
              onClick={onNavigate}
            >
              Browse Menu
            </a>
            <a
              className="rounded-full border border-[#d7c2a4]/[0.55] bg-[#f7efdf]/90 px-5 py-2 font-bold text-[var(--text)] hover:bg-[#f7efdf] hover:shadow-[0_12px_22px_rgba(215,194,164,0.22)]"
              href="#about"
              onClick={onNavigate}
            >
              Meet Bobo
            </a>
          </div>

          <div
            className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
          >
            <div
              className="flex items-center gap-3 rounded-2xl border border-[#d7c2a4]/[0.35] bg-white/70 px-4 py-3 shadow-[0_16px_30px_rgba(215,194,164,0.12)]"
              role="listitem"
            >
              <span className="text-[18px]" aria-hidden="true">
                ☕
              </span>
              <span className="text-[14px] font-bold text-[var(--muted)]">
                Fresh-roasted daily
              </span>
            </div>
            <div
              className="flex items-center gap-3 rounded-2xl border border-[#d7c2a4]/[0.35] bg-white/70 px-4 py-3 shadow-[0_16px_30px_rgba(215,194,164,0.12)]"
              role="listitem"
            >
              <span className="text-[18px]" aria-hidden="true">
                🥐
              </span>
              <span className="text-[14px] font-bold text-[var(--muted)]">
                Baked pastries all morning
              </span>
            </div>
            <div
              className="flex items-center gap-3 rounded-2xl border border-[#d7c2a4]/[0.35] bg-white/70 px-4 py-3 shadow-[0_16px_30px_rgba(215,194,164,0.12)]"
              role="listitem"
            >
              <span className="text-[18px]" aria-hidden="true">
                ✨
              </span>
              <span className="text-[14px] font-bold text-[var(--muted)]">
                Warm, friendly service
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
