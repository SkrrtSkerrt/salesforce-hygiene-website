import { defineConfig } from "astro/config";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: "https://skrrtskerrt.github.io",
  base: githubPages ? "/salesforce-hygiene-website" : "/",
  output: "static",
  build: {
    format: "directory",
  },
  vite: {
    build: {
      sourcemap: false,
    },
  },
});
