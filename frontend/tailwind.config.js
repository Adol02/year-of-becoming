/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF9F6",
        sand: "#F1EFEA",
        ink: "#211F23",
        mute: "#77736F",
        sea: "#283C79",
        wax: "#A34B3E",
        tape: "#E8C46A",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Palatino", "Georgia", "serif"],
        sans: ["DM Sans", "Helvetica Neue", "sans-serif"],
        hand: ["Caveat", "Segoe Script", "cursive"],
      },
      boxShadow: {
        photo: "0 14px 34px rgba(33, 31, 35, 0.12)",
        lift: "0 18px 40px rgba(33, 31, 35, 0.16)",
      },
    },
  },
  plugins: [],
};
