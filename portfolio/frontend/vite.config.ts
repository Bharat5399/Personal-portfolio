import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
// three.js is only imported from a lazily loaded component (HeroScene),
// so Vite puts it in a separate chunk that loads after the first paint.
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2022",
    // The lazy three.js chunk is ~240 kB gzipped by design and never blocks first paint.
    chunkSizeWarningLimit: 1000,
  },
});
