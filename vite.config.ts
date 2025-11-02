import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import lucidePreprocess from "vite-plugin-lucide-preprocess";
import solid from "vite-plugin-solid";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  plugins: [
    solid(),
    tailwindcss(),
    lucidePreprocess(),
  ],
  resolve: {
    alias: {
      "@app": resolve(srcDir, "app"),
      "@pages": resolve(srcDir, "app/pages"),
      "@widgets": resolve(srcDir, "widgets"),
      "@features": resolve(srcDir, "features"),
      "@shared": resolve(srcDir, "shared"),
      "@styles": resolve(srcDir, "styles"),
      'lucide-solid/icons': resolve(__dirname, './node_modules/lucide-solid/dist/source/icons'),
    },

  },
});
