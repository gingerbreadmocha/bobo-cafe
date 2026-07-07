import MeowDivider from "./MeowDivider";

export default function HoursSection() {
  return (
    <div className="border border-orange-300 rounded-lg p-4 flex  flex-col bg-orange-100">
      <div className="flex items-end gap-3 mb-4">
        <img src="cat_icons/hours.png" />
        <h3 className="mb-3 text-[24px] font-bold tracking-[-0.2px] text-[var(--text)]">
          Hours
        </h3>
      </div>
      <ul className="grid gap-2">
        <li className="flex justify-between gap-3 font-semibold text-[var(--muted)]">
          <span>Mon–Thu</span>
          <strong className="text-[var(--text)] font-black">
            7:30am – 6:00pm
          </strong>
        </li>
        <li className="flex justify-between gap-3 font-semibold text-[var(--muted)]">
          <span>Fri</span>
          <strong className="text-[var(--text)] font-black">
            7:30am – 8:00pm
          </strong>
        </li>
        <li className="flex justify-between gap-3 font-semibold text-[var(--muted)]">
          <span>Sat</span>
          <strong className="text-[var(--text)] font-black">
            8:00am – 8:00pm
          </strong>
        </li>
        <li className="flex justify-between gap-3 font-semibold text-[var(--muted)]">
          <span>Sun</span>
          <strong className="text-[var(--text)] font-black">
            8:30am – 4:00pm
          </strong>
        </li>
      </ul>

      <MeowDivider />

      <div className="border border-red-200 bg-red-100 rounded-lg justify-center items-center p-2">
        Remeowber to take breaks!
      </div>
    </div>
  );
}
