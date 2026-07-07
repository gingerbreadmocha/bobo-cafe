import PageSection from "./PageSection";

export default function AboutUsSection() {
  return (
    <PageSection id="about">
      <div className="flex items-center justify-between ">
        <img src="coffee_cat.png" className="hidden md:block" />
        <div className="flex items-center justify-center">
          <img src="/cat_icons/paw.png" className="h-10" />
          <h2 className="text-[48px] md:text-[64px]">About Us</h2>
          <img src="/cat_icons/paw.png" className="h-10" />
        </div>
        <img src="potted_plant_cat.png" className="hidden md:block" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
        <div>
          <p className="mt-2 max-w-[70ch] font-semibold text-[var(--muted)] leading-7">
            Bobo Cafe is built on simple things: a cat named Meowmeowbobo, his
            coffee selection, thoughtful ingredients, and a space that feels
            like a warm hug from the Bobo.
          </p>

          <div className="mt-5 rounded-[22px] border border-[#d7c2a4]/[0.42] bg-white/70 p-5 shadow-soft">
            <h3 className="text-[18px] font-bold text-[var(--text)]">
              Our promise
            </h3>
            <ul className="mt-3 list-disc pl-6 font-semibold text-[var(--muted)] leading-7">
              <li>
                <strong className="text-[var(--text)]">Fresh, always</strong> —
                small-batch drinks and bakes.
              </li>
              <li>
                <strong className="text-[var(--text)]">Cozy by design</strong> —
                bright, calm, and friendly.
              </li>
              <li>
                <strong className="text-[var(--text)]">Made with care</strong> —
                every order gets the extra minute.
              </li>
            </ul>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[26px] border border-[#d7c2a4]/[0.45] bg-gradient-to-b from-[#f7efdf]/60 to-white/80 p-5 shadow-[0_26px_60px_rgba(215,194,164,0.22)]">
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-[#c77d4a]/[0.35] bg-[#c77d4a]/10 px-3 py-2 text-[12px] font-black text-[#8a4e2e]">
                Local vibes
              </span>
              <span className="rounded-full border border-[#d7c2a4]/[0.55] bg-[#d7c2a4]/[0.28] px-3 py-2 text-[12px] font-black text-[#6b554a]">
                Soft &amp; warm
              </span>
            </div>

            <p className="mt-4 font-semibold leading-7 text-[var(--muted)]">
              Whether you’re here for a quick espresso or a slow brunch with
              friends, Bobo Cafe is your little corner of comfort.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-[18px] border border-[#d7c2a4]/[0.35] bg-white/60 p-3">
                <div className="text-[20px] font-black text-[var(--text)]">
                  20+
                </div>
                <div className="mt-1 text-[12px] font-black text-[#8f7f76]">
                  Seasonal sips
                </div>
              </div>
              <div className="rounded-[18px] border border-[#d7c2a4]/[0.35] bg-white/60 p-3">
                <div className="text-[20px] font-black text-[var(--text)]">
                  100%
                </div>
                <div className="mt-1 text-[12px] font-black text-[#8f7f76]">
                  Fresh-baked bites
                </div>
              </div>
              <div className="rounded-[18px] border border-[#d7c2a4]/[0.35] bg-white/60 p-3">
                <div className="text-[20px] font-black text-[var(--text)]">
                  ∞
                </div>
                <div className="mt-1 text-[12px] font-black text-[#8f7f76]">
                  Warm smiles
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-[24px] mx-auto h-[70px] w-[70px] translate-x-0 bg-[radial-gradient(closest-side,rgba(215,194,164,0.4),transparent)] blur-[2px] opacity-80"
          />
        </div>
      </div>
    </PageSection>
  );
}
