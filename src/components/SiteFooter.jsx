import HoursSection from "./HoursSection";
import ContactSection from "./ContactSection";
import QuickLinksSection from "./QuickLinksSection";
import ThankYouSection from "./ThankYouSection";

export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-[#d7c2a4]/[0.35] bg-gradient-to-b from-[#fffaf2] to-[#f7efdf]/60 px-0"
    >
      <div className="mx-auto w-[min(1120px,calc(100%-40px))] py-[50px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <HoursSection />

          <ContactSection />

          <QuickLinksSection />

          <ThankYouSection />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[var(--muted)] font-semibold">
          <span>
            © {new Date().getFullYear()} Bobo Cafe. All rights reserved.
          </span>
          <span className="opacity-90">Made with warm vibes.</span>
        </div>
      </div>
    </footer>
  );
}
