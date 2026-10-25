import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const page = (name: string): string =>
  fileURLToPath(new URL(name, import.meta.url));

/**
 * Two pages: the deck and the calculator. `calc.html` must stay next to `index.html`,
 * because the deck, the short URL and the QR code on slide 14 link to it.
 */
export const pages = {
  index: page("./index.html"),
  calc: page("./calc.html"),
};

export default defineConfig({
  base: "./",
  build: { rollupOptions: { input: pages } },
  test: { include: ["tests/**/*.test.ts"] },
});
