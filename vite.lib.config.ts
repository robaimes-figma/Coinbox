import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

const alias = {
  compositions: path.resolve(__dirname, "./src/ui/compositions"),
  data: path.resolve(__dirname, "./src/data"),
  hooks: path.resolve(__dirname, "./src/ui/hooks"),
  icons: path.resolve(__dirname, "./src/ui/icons"),
  images: path.resolve(__dirname, "./src/ui/images"),
  layout: path.resolve(__dirname, "./src/ui/layout"),
  primitives: path.resolve(__dirname, "./src/ui/primitives"),
  utils: path.resolve(__dirname, "./src/ui/utils"),
};

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.lib.json",
      entryRoot: "src",
      include: [
        "src/vite-env.d.ts",
        "src/ui/**/*",
        "src/data/**/*",
        "src/npm/**/*",
      ],
      exclude: ["**/*.stories.tsx", "**/*.test.tsx"],
    }),
  ],
  resolve: { alias },
  build: {
    emptyOutDir: true,
    outDir: "dist",
    sourcemap: true,
    lib: {
      entry: path.resolve(__dirname, "src/npm/index.ts"),
      name: "Sds",
      formats: ["esm"],
      fileName: "index",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react-aria-components",
        "clsx",
      ],
      output: {
        entryFileNames: "index.js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
});
