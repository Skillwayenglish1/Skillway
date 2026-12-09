// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { copyFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env["GITHUB_PAGES"] === "true";
const customDomain = process.env["VITE_CUSTOM_DOMAIN"] ?? "skillway.uz";
const basePath = process.env["VITE_BASE_PATH"] ?? "/";

function gitHubPagesArtifactsPlugin(): Plugin {
  let root = process.cwd();
  let clientOutDir = "dist/client";
  return {
    name: "github-pages-artifacts",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      root = config.root;
      clientOutDir = config.environments?.["client"]?.build?.outDir ?? "dist/client";
    },
    buildApp: {
      order: "post",
      async handler() {
        const outDir = resolve(root, clientOutDir);
        await copyFile(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
        await writeFile(resolve(outDir, ".nojekyll"), "");
        if (customDomain) {
          await writeFile(resolve(outDir, "CNAME"), `${customDomain}\n`);
        }
      },
    },
  };
}

export default defineConfig({
  ...(isGitHubPages
    ? {
        nitro: false,
        vite: { base: basePath },
        plugins: [gitHubPagesArtifactsPlugin()],
      }
    : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isGitHubPages
      ? {
          prerender: {
            enabled: true,
            crawlLinks: false,
            autoStaticPathsDiscovery: true,
            autoSubfolderIndex: true,
          },
        }
      : {}),
  },
});
