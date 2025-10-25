import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    visualizer({
      filename: "stats/stats.html",
      template: "treemap",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "zustand",
      "clsx",
      "immer",
      "@dnd-kit/core",
      "@dnd-kit/sortable",
      "@dnd-kit/modifiers",
      "lucide-react",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-separator",
      "zundo",
      "html-react-parser",
      "file-saver",
      "jszip",
      "esbuild-wasm",
      "@locaop/icon-picker",
      "motion",
      "@fontsource-variable/geist-mono",
      "@fontsource/gabriela",
      "next-themes",
    ],
  },
  build: {
    target: "es2022",
    minify: "esbuild",
    sourcemap: false,
    chunkSizeWarningLimit: 800,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          dnd: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/modifiers"],
          state: ["zustand", "immer", "zundo"],
          vendor: [
            "esbuild-wasm",
            "jszip",
            "file-saver",
            "react-element-to-jsx-string",
            "use-deep-compare-effect",
          ],
          ui: [
            "sonner",
            "lucide-react",
            "@radix-ui/react-tooltip",
            "@radix-ui/react-separator",
            "@radix-ui/react-select",
            "@radix-ui/react-dialog",
            "@radix-ui/react-label",
            "@radix-ui/react-popover",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-alert-dialog",
            "@radix-ui/react-switch",
            "@radix-ui/react-slider",
            "@radix-ui/react-slot",
            "@radix-ui/react-accordion",
            "vaul",
          ],
          parser: ["html-react-parser"],
          icon: ["@locaop/icon-picker"],
          motion: ["motion"],
          themes: ["next-themes", "clsx", "tailwindcss", "tailwind-merge"],
        },
      },
    },
  },
});
