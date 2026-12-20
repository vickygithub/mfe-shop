import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      // Unique name of this app in the federation. Hosts use it to import: "products/ProductList"
      name: "products",
      // The file other apps download first to learn what this app exposes
      filename: "remoteEntry.js",
      // The public list: key is the public name, value is the file inside this app
      exposes: {
        "./ProductList": "./src/ProductList.jsx",
      },
      // These apps are plain JavaScript, so skip TypeScript type generation
      dts: false,
      // Libraries to use from one shared copy instead of bundling them again
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },
    }),
  ],
  server: {
    port: 3001,
    strictPort: true,
    // Tells the remote which address its files are served from,
    // so the host can find them from another port
    origin: "http://localhost:3001",
  },
  preview: { port: 3001, strictPort: true },
  build: { target: "chrome89" },
});
