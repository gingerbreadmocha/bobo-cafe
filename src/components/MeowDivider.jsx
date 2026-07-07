export default function MeowDivider({ text }) {
  return (
    <div class="relative flex items-center py-6">
      <div class="flex-grow border-t border-amber-800 shadow-sm"></div>

      <img className="h-4 md:h-8" src="cat_icons/paw.png" />
      <span class="mx-4 flex-shrink-0 text-amber-800 font-semibold uppercase drop-shadow-md tracking-wider">
        {text}
      </span>

      <img className="h-4 md:h-8" src="cat_icons/paw.png" />

      <div class="flex-grow border-t border-amber-800 shadow-sm"></div>
    </div>
  );
}
