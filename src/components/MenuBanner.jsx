export default function MenuBanner({ name }) {
  const title = name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <article className="flex space-between mt-8">
      <div className="flex">
        <div class="relative hidden md:flex items-center justify-center w-24 h-24 rounded-full border-2 border-amber-900 bg-transparent">
          <div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-8 border-b-8 border-l-[12px] border-t-transparent border-b-transparent border-l-amber-900"></div>

          <span class="text-amber-900 text-sm font-medium">Meow!</span>
        </div>
        <img src="cat_icons/header_cat.png" className="h-10 md:h-30 w-auto" />
      </div>
      <div className="flex flex-col text-center justify-center m-auto">
        <h1 class="text-4xl lg:text-6xl">Purrfect {title}</h1>
      </div>

      <div className="ml-auto hidden md:block">
        <img src="cat_icons/paw_prints.png" />
      </div>
    </article>
  );
}
