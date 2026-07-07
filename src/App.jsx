import FeedbackSection from "./components/FeedbackSection";
import PageSection from "./components/PageSection";
import HeroBanner from "./components/HeroBanner";
import MenuCard from "./components/MenuCard";
import MenuBanner from "./components/MenuBanner";
import MeowDivider from "./components/MeowDivider";
import AboutUsSection from "./components/AboutUsSection";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { drinks, desserts } from "./menuItems";

export default function App() {
  const onNavigate = (e) => {
    const href = e.currentTarget?.getAttribute?.("href") || "";
    if (!href.startsWith("#")) return;

    const id = href.slice(1);
    const el = document.getElementById(id);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="top">
      <SiteHeader onNavigate={onNavigate} />
      <main className="main">
        <HeroBanner onNavigate={onNavigate} />
        <PageSection
          id="menu"
          className="border-t border-[#d7c2a4]/[0.35] bg-gradient-to-b from-[#fffaf2]/60 to-[#fffaf2]"
        >
          <div className="px-0 mt-16">
            <div className="mb-6">
              <h2 className="text-[36px] tracking-[-0.6px] text-[var(--text)]">
                Menu
              </h2>
              <p className="mt-2 max-w-[70ch] font-semibold text-[var(--muted)] leading-7">
                This menu is a placeholder for now—our final lineup is coming
                soon. For now, enjoy these sweet samples.
              </p>
            </div>

            <MenuBanner name="Drinks" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {drinks.map((drink) => (
                <MenuCard key={drink.name} {...drink} />
              ))}
            </div>

            <MeowDivider text="Meow-velously brewed" />

            <MenuBanner name="Desserts" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {desserts.map((dessert) => (
                <MenuCard key={dessert.name} {...dessert} />
              ))}
            </div>

            <MeowDivider text="Made with some paw meowgic" />

            <FeedbackSection />
          </div>
        </PageSection>

        <AboutUsSection />

        <div className="h-5" />
      </main>
      <SiteFooter />
    </div>
  );
}
