import preset from "../shared/tailwind-preset.cjs";

/** @type {import('tailwindcss').Config} */
export default {
  // Shared colours and fonts come from here
  presets: [preset],
  // Tailwind only generates CSS for classes found in these files
  content: ["./index.html", "./src/**/*.{js,jsx}"],
};
