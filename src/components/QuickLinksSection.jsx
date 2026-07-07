import MeowDivider from "./MeowDivider";

const QuickLink = ({ refLink, title, imgLink }) => {
  return (
    <a
      className="flex items-center justify-between px-3 py-2 font-black text-[var(--muted)] hover:shadow-[0_22px_40px_rgba(215,194,164,0.22)] hover:-translate-y-0.5 transition-transform"
      href={refLink}
    >
      <span className="flex items-center">
        <img src={imgLink} className="h-8 mr-2" />
        {title}
      </span>

      <span>&gt;</span>
    </a>
  );
};

export default function ContactSection() {
  return (
    <div className="border border-orange-300 rounded-lg p-4 flex  flex-col bg-orange-100">
      <div className="flex items-end gap-3 my-4">
        <img src="footer/footer_paw.png" className="h-10" />
        <h3 className="text-[24px] font-bold tracking-[-0.2px] text-[var(--text)]">
          Contact Us
        </h3>
      </div>
      <div className="flex flex-col gap-3">
        <QuickLink refLink="#menu" title="Menu" imgLink="cat_icons/spoon.png" />
        <QuickLink
          refLink="#about"
          title="About Us"
          imgLink="cat_icons/strawberry_cat.png"
        />
        <QuickLink
          refLink="#top"
          title="Back to top"
          imgLink="cat_icons/mocha_cat.png"
        />
      </div>
    </div>
  );
}
