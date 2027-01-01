import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

async function prerender() {
  console.log("Building SSR bundle for multi-page pre-rendering...");
  await build({
    root,
    build: {
      ssr: "src/entry-server.tsx",
      outDir: "dist-ssr",
      emptyOutDir: true,
    },
    configFile: path.resolve(root, "vite.config.ts"),
    logLevel: "warn",
  });

  const entryServerPath = path.resolve(root, "dist-ssr/entry-server.js");
  const { render, getSeoPages } = await import(`file://${entryServerPath}`);

  const baseTemplate = fs.readFileSync(
    path.resolve(root, "dist/index.html"),
    "utf-8"
  );

  const headPattern = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
  const noscriptPattern = /<!-- NOSCRIPT_START -->[\s\S]*?<!-- NOSCRIPT_END -->/;

  if (!headPattern.test(baseTemplate) || !noscriptPattern.test(baseTemplate)) {
    throw new Error(
      "Missing SEO_HEAD_START/END or NOSCRIPT_START/END markers in dist/index.html"
    );
  }

  const pages = getSeoPages();
  for (const page of pages) {
    const { html } = render(page.route);
    let output = baseTemplate
      .replace(
        headPattern,
        `<!-- SEO_HEAD_START -->\n    ${page.headHtml}\n    <!-- SEO_HEAD_END -->`
      )
      .replace(
        noscriptPattern,
        `<!-- NOSCRIPT_START -->\n    ${page.noscriptHtml}\n    <!-- NOSCRIPT_END -->`
      )
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const outPath = path.resolve(root, page.outputFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, output);
    console.log(
      `Pre-rendered ${page.route} -> ${page.outputFile} (${Math.round(html.length / 1024)} KB content)`
    );
  }

  // Clean up temporary SSR bundle
  fs.rmSync(path.resolve(root, "dist-ssr"), { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
