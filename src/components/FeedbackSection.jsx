import { useState } from "react";
import MeowDivider from "./MeowDivider";

const sampleFeedback = [
  {
    id: 1,
    name: "Sir Bean",
    text: "So cozy! I'll give this 5 out of 5 meows!",
    color: "bg-amber-100/90 rotate-1",
    rating: 5,
  },
  {
    id: 2,
    name: "Spoon",
    text: "Can you bring back the meowtato balls?!",
    color: "bg-rose-100/90 rotate-2",
    rating: 4,
  },
];

const stickyColors = [
  "bg-amber-100/90 rotate-1",
  "bg-emerald-100/90 -rotate-2",
  "bg-rose-100/90 rotate-2",
  "bg-orange-100/90 -rotate-1",
];

export default function FeedbackSection() {
  const [feedbackList, setFeedbackList] = useState(sampleFeedback);
  const [name, setName] = useState();
  const [text, setText] = useState();
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const randomColor =
      stickyColors[Math.floor(Math.random() * stickyColors.length)];
    const newFeedback = {
      id: Date.now(),
      name: name.trim() || "Anonymous Cafe Lover",
      text: text.trim(),
      color: randomColor,
    };

    setFeedbackList([newFeedback, ...feedbackList]);
    setName("");
    setText("");
  };

  return (
    <div className="relative">
      <div className="flex space-between">
        <div className="flex">
          <div class="relative hidden md:flex items-center justify-center w-24 h-24 rounded-full border-2 border-amber-900 bg-transparent">
            <div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-8 border-b-8 border-l-[12px] border-t-transparent border-b-transparent border-l-amber-900"></div>

            <span class="text-amber-900 text-sm font-medium">
              <svg
                class="w-12 h-12 text-red-500 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
          </div>
          <img src="cat_icons/header_cat.png" className="h-8 md:h-30 w-auto" />
        </div>
        <div className="flex flex-col text-center justify-center md:ml-16">
          <h1 class="text-3xl lg:text-4xl">Purrfect Feedback</h1>
          <p>Your thoughts help us make every visit even more purrfect!</p>
        </div>
      </div>

      <div className="absolute right-0 top-0 hidden md:block">
        <img src="clipboard_cat.png" />
      </div>

      {/* Feedback form*/}
      <div className="bg-transparent mt-8 p-6 md:p-8 rounded-3xl shadow-sm border border-[#d7c2a4]/[0.42] mx-auto">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 grid-cols-1 md:grid-cols-2"
        >
          <div>
            <label className="flex text-s items-center font-semibold uppercase tracking-wider text-[var(--muted)] mb-1.5 ml-1">
              <img src="cat_icons/spoon.png" className="h-8 mr-2" />
              Your Name (Optional)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sir Bean"
              className="w-full px-4 py-2.5 bg-stone-50 border border-[#d7c2a4]/[0.42] rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 transition-all duration-200"
            />
          </div>

          <div>
            <label className="flex items-center text-s font-semibold uppercase tracking-wider text-[var(--muted)] mb-1.5 ml-1">
              <img src="cat_icons/mocha_cat.png" className="h-8 mr-2" />
              Email (Optional)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="sirbean@bobokingdom.com"
              className="w-full px-4 py-2.5 bg-stone-50 border border-[#d7c2a4]/[0.42] rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 transition-all duration-200"
            />
          </div>

          <div>
            <label className="flex items-center text-s font-semibold uppercase tracking-wider text-[var(--muted)] mb-1.5 ml-1">
              How was your experience?
            </label>
            {[...Array(5)].map((_, index) => {
              const ratingValue = index + 1;

              return (
                <button
                  type="button"
                  key={ratingValue}
                  className="mr-8"
                  onClick={() => setRating(ratingValue)}
                >
                  <img
                    src={`cat_icons/ratings/rating_${ratingValue}.png`}
                    className={rating === ratingValue ? "h-12" : "h-10"}
                  />
                </button>
              );
            })}

            <div className="flex items-center gap-3">
              <img src="cat_icons/paw.png" className="h-8" />
              Tap a cat to rate!
              <img src="cat_icons/paw.png" className="h-8" />
            </div>
          </div>

          <div>
            <label className="block text-s font-semibold uppercase tracking-wider text-stone-500 mb-1.5 ml-1">
              Tell us more (optional)
            </label>
            <textarea
              required
              rows="3"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What's on your mind?..."
              className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 transition-all duration-200 resize-none"
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-4 w-full py-3 bg-amber-800 hover:bg-amber-900 text-white font-medium text-sm rounded-2xl transition-colors duration-200 shadow-sm shadow-amber-950/10 focus:outline-none focus:ring-2 focus:ring-amber-700/40"
          >
            <img src="cat_icons/paw_nobg.png" className="h-6" />
            Leave a Note
            <img src="cat_icons/paw_nobg.png" className="h-6" />
          </button>
        </form>
      </div>

      {/* Stickies board*/}
      <div className="space-y-4">
        <MeowDivider text="Community Board" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-2 mb-8">
          {feedbackList.map((item) => (
            <div
              key={item.id}
              className={`p-6 shadow-md transition-transform duration-200 hover:scale-105 hover:rotate-0 hover:shadow-lg flex flex-col justify-between min-h-[160px] border border-black/5 ${item.color}`}
              style={{
                clipPath:
                  "polygon(0% 0%, 100% 0%, 100% 90%, 93% 100%, 0% 100%)", // Subtle page curl look at bottom-right
              }}
            >
              {/* Pin accent */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-amber-700/30 rounded-full shadow-inner" />

              <p className="text-stone-700 text-sm font-medium leading-relaxed italic pt-2">
                "{item.text}"
              </p>

              <div className="mt-4 pt-2 border-t border-stone-900/5 flex justify-between items-center text-xs font-semibold text-stone-500 tracking-wide">
                <span>— {item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <MeowDivider text="Leave us a note!" />
    </div>
  );
}
