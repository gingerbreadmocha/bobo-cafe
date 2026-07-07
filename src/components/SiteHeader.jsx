export default function SiteHeader({ onNavigate }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#d7c2a4]/[0.35] bg-[#fffaf2]/75 backdrop-blur">
      <div className="mx-auto flex w-[min(1120px,calc(100%-40px))] items-center gap-5 py-3">
        <a
          className="inline-flex items-center gap-2 no-underline"
          href="#top"
          onClick={(e) => onNavigate?.(e)}
        >
          <img src="footer/footer_paw.png" />
          <span className="text-[20px] font-bold tracking-[0.2px] text-[var(--text)]">
            Bobo Cafe
          </span>
        </a>

        <nav className="ml-3 hidden items-center gap-4 md:flex">
          <a
            className="rounded-full px-2.5 py-2 font-semibold text-[var(--muted)] hover:bg-[#d7c2a4]/[0.35] hover:text-[var(--text)]"
            href="#menu"
            onClick={(e) => onNavigate?.(e)}
          >
            Menu
          </a>
          <a
            className="rounded-full px-2.5 py-2 font-semibold text-[var(--muted)] hover:bg-[#d7c2a4]/[0.35] hover:text-[var(--text)]"
            href="#about"
            onClick={(e) => onNavigate?.(e)}
          >
            About
          </a>
          <a
            className="rounded-full px-2.5 py-2 font-semibold text-[var(--muted)] hover:bg-[#d7c2a4]/[0.35] hover:text-[var(--text)]"
            href="#contact"
            onClick={(e) => onNavigate?.(e)}
          >
            Contact
          </a>
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <a
            className="rounded-full border border-[#d7c2a4]/[0.55] bg-[#f7efdf]/90 px-4 py-2 font-bold text-[var(--text)] hover:bg-[#f7efdf] hover:shadow-[0_12px_22px_rgba(215,194,164,0.22)]"
            href="#menu"
            onClick={(e) => onNavigate?.(e)}
          >
            View Menu
          </a>
          <a
            className="rounded-full bg-[#c77d4a] px-4 py-2 font-bold text-white shadow-[0_10px_20px_rgba(199,125,74,0.25)] hover:shadow-[0_14px_26px_rgba(199,125,74,0.33)]"
            href="#contact"
            onClick={(e) => onNavigate?.(e)}
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
