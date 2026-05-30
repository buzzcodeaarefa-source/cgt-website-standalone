import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        "spare-parts": resolve(__dirname, "spare-parts.html"),
        energy: resolve(__dirname, "energy.html"),
        trading: resolve(__dirname, "trading.html"),
        "why-us": resolve(__dirname, "why-us.html"),
        contact: resolve(__dirname, "contact.html"),
      },
    },
  },
  server: {
    port: 3000,
    host: true,
  },
});
