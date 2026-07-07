import MeowDivider from "./MeowDivider";

export default function ContactSection() {
  return (
    <div className="border border-orange-300 rounded-lg p-4 flex  flex-col bg-orange-100">
      <div className="flex items-end gap-3 mb-4">
        <img src="footer/envelope.png" />
        <h3 className="mb-3 text-[24px] font-bold tracking-[-0.2px] text-[var(--text)]">
          Contact Us
        </h3>
      </div>
      <ul className="grid gap-2">
        <li className="flex justify-between items-center gap-3 font-semibold text-[var(--muted)]">
          <img src="footer/phone.png" className="h-10" />
          <strong className="text-[var(--text)] font-black">
            (555) 013-2048
          </strong>
        </li>
        <li className="flex justify-between items-center gap-3 font-semibold text-[var(--muted)]">
          <img src="footer/mail.png" className="h-10" />
          <strong className="text-[var(--text)] font-black">
            hello@bobocafe.com
          </strong>
        </li>
      </ul>

      <MeowDivider />
      <div className="flex justify-center">
        <img src="footer/cup_cat.png" className="h-20" />
      </div>
    </div>
  );
}
