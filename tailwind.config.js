/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bobo: {
          beige0: "#fffaf2",
          beige1: "#f7efdf",
          beige2: "#eadfca",
          beige3: "#d7c2a4",
          ink: "#2a2425",
          muted: "#6c5e58",
          salmon: "#c77d4a",
        },
      },
      boxShadow: {
        soft: "0 18px 32px rgba(215, 194, 164, 0.14)",
        soft2: "0 26px 46px rgba(215, 194, 164, 0.22)",
      },
      borderRadius: {
        xl2: "22px",
      },
    },
  },
  plugins: [],
};
