/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { primary: "#007880", dark: "#006878", deep: "#005A64", ink: "#0F1313", paper: "#F5F6F3" },
    fontFamily: { display: ['Anybody', 'system-ui', 'sans-serif'], body: ['"Albert Sans"', 'system-ui', 'sans-serif'] }
  } },
  plugins: []
};
