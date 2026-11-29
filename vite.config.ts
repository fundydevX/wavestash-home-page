import { defineConfig } from "vite";
import dyadComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import path from "path";

<<<<<<< HEAD
export default defineConfig({
  base: "/",
=======
export default defineConfig(() => ({
  base: "/wavestash-home-page/",
>>>>>>> fc01affd7613224e0f6cc24eb9c69cf374b1b64d
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [dyadComponentTagger(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
