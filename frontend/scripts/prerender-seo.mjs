import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { cvMakerSeo } from "../src/config/cvMakerSeo.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const sitemapPath = path.join(rootDir, "public", "sitemap.xml");
const siteUrl = "https://www.resumebuilder.pk";

function readSitemapRoutes() {
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const locPattern = /<loc>([^<]+)<\/loc>/g;
  const routes = [];
  let match;

  while ((match = locPattern.exec(sitemap)) !== null) {
    const url = new URL(match[1]);
    routes.push(url.pathname.replace(/\/$/, "") || "/");
  }

  return Array.from(new Set(routes));
}

function getCanonical(route) {
  return route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;
}

function getOutputPath(route) {
  if (route === "/") return path.join(distDir, "index.html");
  return path.join(distDir, route, "index.html");
}

function withCanonical(html, canonicalUrl) {
  const canonicalTag = `    <link rel="canonical" href="${canonicalUrl}" />`;
  const withoutCanonical = html.replace(/\s*<link\s+rel=["']canonical["'][^>]*>\s*/gi, "\n");

  if (withoutCanonical.includes("</head>")) {
    return withoutCanonical.replace("</head>", `${canonicalTag}\n  </head>`);
  }

  return `${withoutCanonical}\n${canonicalTag}\n`;
}

const routes = readSitemapRoutes();

const previewPort = 4179;
const previewOrigin = `http://127.0.0.1:${previewPort}`;
const viteBin = path.join(rootDir, "node_modules", "vite", "bin", "vite.js");
const preview = spawn(
  process.execPath,
  [viteBin, "preview", "--host", "127.0.0.1", "--port", String(previewPort), "--strictPort"],
  { cwd: rootDir, stdio: "ignore" },
);

let browser;

try {
  const serverDeadline = Date.now() + 20_000;
  let serverReady = false;

  while (Date.now() < serverDeadline) {
    try {
      const response = await fetch(previewOrigin);
      if (response.ok) {
        serverReady = true;
        break;
      }
    } catch {
      // Vite preview is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  if (!serverReady) {
    throw new Error("Vite preview did not become ready for SEO prerendering.");
  }

  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(30_000);
  page.setDefaultTimeout(20_000);

  for (const route of routes) {
    const response = await page.goto(`${previewOrigin}${route}`, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) {
      throw new Error(`Could not prerender ${route}: HTTP ${response?.status() ?? "no response"}.`);
    }

    await page.waitForFunction(() => {
      const root = document.getElementById("root");
      return root && root.childElementCount > 0;
    });

    // Allow route metadata effects and deferred content to settle before saving HTML.
    await new Promise((resolve) => setTimeout(resolve, 300));

    let html = await page.evaluate(() => `<!doctype html>\n${document.documentElement.outerHTML}`);
    html = withCanonical(html, getCanonical(route));

    if (route === "/cv-maker") {
      html = html
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${cvMakerSeo.title}</title>`)
        .replace(/(<meta\s+[^>]*name="description"\s+content=")[^"]*/i, `$1${cvMakerSeo.description}`)
        .replace(/(<meta\s+property="og:title"\s+content=")[^"]*/i, `$1${cvMakerSeo.title}`)
        .replace(/(<meta\s+property="og:description"\s+content=")[^"]*/i, `$1${cvMakerSeo.description}`)
        .replace(/(<meta\s+property="og:url"\s+content=")[^"]*/i, `$1${cvMakerSeo.url}`);
    }

    const outputPath = getOutputPath(route);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, html);
  }
} finally {
  if (browser) await browser.close();
  preview.kill();
}

console.log(`Prerendered ${routes.length} rendered HTML pages with crawlable links and canonical tags.`);
