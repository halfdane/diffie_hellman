import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const page = (name: string): string =>
  fileURLToPath(new URL(name, import.meta.url));

/**
 * Three pages: the deck, the calculator and the Bob form. `calc.html` must stay next to
 * `index.html`, because the deck, the short URL and the QR code on the `calculator` slide link to it.
 * `bob.html` sits there too (the `pq-selfdo` slide names its address).
 */
export const pages = {
  index: page("./index.html"),
  calc: page("./calc.html"),
  bob: page("./bob.html"),
};

export default defineConfig({
  base: "./",
  build: { rollupOptions: { input: pages } },
  test: { include: ["tests/**/*.test.ts"] },
});
