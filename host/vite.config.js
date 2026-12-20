import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      // Name of this app in the federation
      name: "host",
      // Address book: key = first part of the import path ("products/ProductList"),
      // entry = the remoteEntry.js file that remote serves
      remotes: {
        products: {
          type: "module",
          name: "products", // must match the "name" in the products app config
          entry: "http://localhost:3001/remoteEntry.js",
        },
        cart: {
          type: "module",
          name: "cart", // must match the "name" in the cart app config
          entry: "http://localhost:3002/remoteEntry.js",
        },
      },
      // These apps are plain JavaScript, so skip TypeScript type generation
      dts: false,
      // Same shared libraries as the remotes, so all apps use one copy of React
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },
    }),
  ],
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
  build: { target: "chrome89" },
});
