import { colorMap } from "../colorMap";

export default function MenuCard({
  name,
  desc,
  price,
  tag,
  type,
  img,
  colorMapping,
  catIcon,
}) {
  const colors = colorMap[colorMapping] || "orange";

  return (
    <article className="mt-6 border border-orange-300 rounded-lg p-4 flex flex-col space-between">
      <div>
        <div className="flex justify-center items-center">
          <img src={`${img}`} className="h-50 w-auto max-w-60 mb-8" />
        </div>

        <div className="flex flex-col items-center justify-center text-center mb-2">
          <h3 className="m-0 text-[20px] tracking-[-0.2px] text-[var(--text)] font-bold">
            {name}
          </h3>

          <p className="mt-3 mb-4 text-[16px] font-semibold leading-relaxed text-[var(--muted)]">
            {desc}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center mb-4">
          <span className="text-[var(--text)] text-[18px] text-pink-400 font-bold">
            {price}
          </span>
        </div>
      </div>

      <div className="mt-auto">
        <span
          className={`${colors.bg} border ${colors.border} rounded-2xl text-[14px] italic w-full h-10 text-center ${colors.text} flex items-center`}
        >
          <img
            src={`${catIcon}`}
            className="h-8 mt-8 mx-1 w-auto max-w-60 mb-8"
          />
          {tag}
        </span>
      </div>
    </article>
  );
}
