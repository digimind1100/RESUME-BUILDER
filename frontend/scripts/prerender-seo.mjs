import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { cvMakerSeo } from "../src/config/cvMakerSeo.js";
import { assertPrerenderRoutePath } from "./prerender-route-validation.mjs";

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
const browserExecutable = puppeteer.executablePath({ headless: true });

if (!fs.existsSync(browserExecutable)) {
  throw new Error(
    `Puppeteer Chrome was not found at ${browserExecutable}. ` +
      "Install the pinned browser with `npm run install:browser` before prerendering.",
  );
}

console.log(`Using Puppeteer browser executable: ${browserExecutable}`);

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

  browser = await puppeteer.launch({
    browser: "chrome",
    executablePath: browserExecutable,
    headless: true,
    // Vercel runs build steps in a Linux environment where Chrome may not have a usable sandbox.
    args: ["--no-sandbox"],
  });
  const actualBrowserVersion = (await browser.version()).replace(/^Chrome\//, "");
  if (actualBrowserVersion !== puppeteer.browserVersion) {
    throw new Error(
      `Puppeteer expected Chrome ${puppeteer.browserVersion}, but launched ${actualBrowserVersion}.`,
    );
  }
  console.log(`Launched Puppeteer Chrome ${actualBrowserVersion}.`);
  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(30_000);
  page.setDefaultTimeout(20_000);
  await page.setRequestInterception(true);
  page.on("request", async (request) => {
    const requestUrl = new URL(request.url());
    if (
      (requestUrl.origin === "https://ipapi.co" && requestUrl.pathname === "/json/") ||
      (requestUrl.origin === "https://ipwho.is" && requestUrl.pathname === "/")
    ) {
      await request.respond({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: JSON.stringify({ country_code: "PK" }),
      });
      return;
    }

    await request.continue();
  });
  let internalAnchorCount = 0;
  let externalAnchorCount = 0;

  for (const route of routes) {
    const requestedUrl = `${previewOrigin}${route}`;
    const response = await page.goto(requestedUrl, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) {
      throw new Error(`Could not prerender ${route}: HTTP ${response?.status() ?? "no response"}.`);
    }

    await page.waitForFunction(() => {
      const root = document.getElementById("root");
      return root && root.childElementCount > 0;
    });

    // Allow route metadata effects and deferred content to settle before saving HTML.
    await new Promise((resolve) => setTimeout(resolve, 300));

    assertPrerenderRoutePath(requestedUrl, page.url());

    let html = await page.evaluate(() => `<!doctype html>\n${document.documentElement.outerHTML}`);
    html = withCanonical(html, getCanonical(route));

    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)].map((match) => match[1]);
    const internalCount = hrefs.filter((href) => href.startsWith("/") && !href.startsWith("//")).length;
    const externalCount = hrefs.filter((href) => {
      if (!/^https?:\/\//i.test(href)) return false;
      return new URL(href).host !== new URL(siteUrl).host;
    }).length;

    if (internalCount === 0) {
      throw new Error(`Rendered route ${route} has no crawlable internal anchors.`);
    }
    internalAnchorCount += internalCount;
    externalAnchorCount += externalCount;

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

    if (!fs.existsSync(outputPath) || fs.statSync(outputPath).size === 0) {
      throw new Error(`Prerendered HTML was not written to the Vercel output directory for ${route}.`);
    }
  }

  console.log(
    `Verified ${routes.length} prerendered routes in ${distDir}: ` +
      `${internalAnchorCount} internal anchors and ${externalAnchorCount} external anchors.`,
  );
} finally {
  if (browser) await browser.close();
  preview.kill();
}

console.log(`Prerendered ${routes.length} rendered HTML pages with crawlable links and canonical tags.`);
