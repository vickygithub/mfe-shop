/**
 * Shared Tailwind preset for ReactShop (host, products, cart).
 * Every app lists this file in its own tailwind.config.js under `presets`,
 * so "bg-products" or "text-brand" means the same thing in all three apps.
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        // Host header
        brand: "#293b5f",
        // Products microfrontend
        products: {
          DEFAULT: "#326b58",
          dark: "#28574a",
          light: "#eefaf4",
          border: "#4b9277",
          text: "#2f6b56",
        },
        // Cart microfrontend
        cart: {
          DEFAULT: "#6f54a3",
          dark: "#5d4590",
          light: "#f4effd",
          border: "#8e6cbf",
          text: "#6f54a3",
        },
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"],
      },
    },
  },
};
