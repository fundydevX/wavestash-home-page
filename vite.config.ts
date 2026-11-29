import { defineConfig, loadEnv } from "vite";
import dyadComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const repository = process.env.GITHUB_REPOSITORY || env.GITHUB_REPOSITORY;
  const [repositoryOwner, repositoryName] = repository?.split("/") ?? [];
  const isUserSite = repositoryName === `${repositoryOwner}.github.io`;

  return {
    base: repositoryName && !isUserSite ? `/${repositoryName}/` : "/",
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
  };
});
