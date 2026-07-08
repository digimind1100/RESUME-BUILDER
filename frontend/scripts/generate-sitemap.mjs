import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const publicDir = path.join(rootDir, "public");

const siteUrl = (process.env.SITE_URL || "https://www.resumebuilder.pk").replace(/\/$/, "");
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
}).format(new Date());

const excludedPaths = new Set([
  "/admin/payments",
  "/admin/review",
  "/admin/reviews",
  "/data-elite",
  "/resume-classic",
  "/preview-classic",
  "/clean-professional",
  "/creative-bold",
  "/minimal-accent",
  "/elegant-classic",
  "/medical-elites",
  "/engineer-elites",
  "/soft-tech",
  "/free-basic",
  "/royal-designer",
  "/neoedge-pro",
  "/neoEdge-pro",
  "/test-pagination",
  "/florence-classic",
  "/engineer-prime",
  "/aviation-pro",
  "/teacher-elite",
  "/coverletter",
  "/coverletter-generator",
  "/blog/content-catagories",
  "/cv-maker/templates",
  "/cv-maker/features",
  "/cv-maker/cover-letter",
  "/cv-maker/coverletter",
  "/cv-maker/policies",
  "/cv-maker/contact",
  "/cv-maker/blog",
  "/ai-resume-builder/templates",
  "/ai-resume-builder/features",
  "/ai-resume-builder/cover-letter",
  "/ai-resume-builder/coverletter",
  "/ai-resume-builder/policies",
  "/ai-resume-builder/contact",
  "/ai-resume-builder/blog",
  "/resume-builder/templates",
  "/resume-builder/features",
  "/resume-builder/cover-letter",
  "/resume-builder/coverletter",
  "/resume-builder/policies",
  "/resume-builder/contact",
  "/resume-builder/blog",
  "/cover-letter-builder/templates",
  "/cover-letter-builder/features",
  "/cover-letter-builder/cover-letter",
  "/cover-letter-builder/coverletter",
  "/cover-letter-builder/policies",
  "/cover-letter-builder/contact",
  "/cover-letter-builder/blog"
]);

const priorityByPath = new Map([
  ["/", "1.0"],
  ["/pricing", "0.9"],
  ["/templates", "0.9"],
  ["/cv-maker", "0.9"],
  ["/ai-resume-builder", "0.9"],
  ["/resume-builder", "0.9"],
  ["/cover-letter-builder", "0.9"],
  ["/cover-letter-examples", "0.9"],
  ["/cv-maker/templates", "0.9"],
  ["/features", "0.8"],
  ["/cover-letter", "0.8"],
  ["/blog", "0.8"],
  ["/content-categories", "0.8"],
  ["/content-categories/resume-guides", "0.8"],
  ["/content-categories/resume-examples", "0.8"],
  ["/content-categories/cv-maker-guides", "0.8"],
  ["/content-categories/career-advice", "0.8"],
  ["/content-categories/international-career", "0.8"],
  ["/content-categories/cover-letter", "0.8"],
  ["/policies", "0.6"],
  ["/contact", "0.6"]
]);

const contentCategoryRoutes = [
  "/content-categories",
  "/content-categories/resume-guides",
  "/content-categories/resume-examples",
  "/content-categories/cv-maker-guides",
  "/content-categories/career-advice",
  "/content-categories/international-career",
  "/content-categories/cover-letter",
  "/content-categories/international-career/how-to-create-a-cv-for-jobs-in-dubai",
  "/content-categories/international-career/how-to-create-a-cv-for-jobs-in-saudi-arabia",
  "/content-categories/international-career/how-to-create-a-cv-for-jobs-in-qatar",
  "/content-categories/international-career/how-to-create-a-cv-for-jobs-in-canada",
  "/content-categories/career-advice/how-to-create-your-first-cv-after-graduation",
  "/content-categories/career-advice/career-change-cv-how-to-highlight-transferable-skills",
  "/content-categories/career-advice/how-to-write-a-cv-after-a-career-break",
  "/content-categories/career-advice/how-to-update-your-cv-for-a-new-job-application",
  "/content-categories/career-advice/how-to-create-a-cv-for-an-internship",
  "/content-categories/career-advice/how-to-create-a-cv-for-remote-jobs",
  "/content-categories/career-advice/government-job-cv-guide",
  "/content-categories/career-advice/private-job-cv-guide",
  "/content-categories/cv-maker-guides/free-cv-maker-online-create-a-professional-cv-in-minutes",
  "/content-categories/cv-maker-guides/online-cv-maker-vs-microsoft-word",
  "/content-categories/cv-maker-guides/why-use-an-online-cv-maker-instead-of-creating-a-cv-manually",
  "/content-categories/cv-maker-guides/how-an-ai-cv-maker-saves-time-for-job-seekers",
  "/content-categories/cv-maker-guides/features-to-look-for-in-a-professional-cv-maker",
  "/content-categories/cv-maker-guides/can-a-cv-maker-help-you-get-more-interviews",
  "/content-categories/cv-maker-guides/how-to-edit-your-cv-after-creating-it-online",
  "/content-categories/cv-maker-guides/cv-design-trends-for-2026",
  "/content-categories/cv-maker-guides/common-cv-questions-answered-complete-faq-guide",
  "/content-categories/cv-maker-guides/best-cv-for-students-with-no-experience",
  "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026",
  "/content-categories/resume-guides/how-to-make-ats-friendly-resume-in-pakistan-2026",
  "/content-categories/resume-guides/how-to-write-work-experience-on-a-resume",
  "/content-categories/resume-guides/best-skills-for-a-resume-2026",
  "/content-categories/resume-guides/how-to-write-a-professional-summary",
  "/content-categories/resume-guides/ats-resume-guide",
  "/content-categories/resume-guides/resume-mistakes-to-avoid",
  "/content-categories/resume-guides/how-to-write-achievements-on-a-resume",
  "/content-categories/resume-guides/one-page-vs-two-page-resume",
  "/content-categories/resume-guides/resume-checklist-before-applying",
  "/content-categories/resume-guides/ats-keywords-for-resumes",
  "/content-categories/resume-guides/resume-vs-cv-difference-in-pakistan-2026",
  "/content-categories/cover-letter/how-to-write-a-cover-letter",
  "/content-categories/cover-letter/how-long-should-a-cover-letter-be",
  "/content-categories/cover-letter/how-to-start-a-cover-letter-that-gets-attention",
  "/content-categories/cover-letter/how-to-end-a-cover-letter-professionally",
  "/content-categories/cover-letter/best-cover-letter-format-for-2026",
  "/content-categories/cover-letter/top-cover-letter-mistakes-that-cost-you-interviews",
  "/content-categories/cover-letter/teacher-cover-letter-example",
  "/content-categories/cover-letter/accountant-cover-letter-example",
  "/content-categories/cover-letter/software-engineer-cover-letter-example",
  "/content-categories/cover-letter/graphic-designer-cover-letter-example",
  "/content-categories/cover-letter/customer-service-cover-letter-example",
  "/content-categories/cover-letter/sales-executive-cover-letter-example",
  "/content-categories/cover-letter/hr-manager-cover-letter-example",
  "/content-categories/cover-letter/nurse-cover-letter-example",
  "/content-categories/cover-letter/cover-letter-mistakes-to-avoid",
  "/content-categories/cover-letter/email-cover-letter-guide",
  "/content-categories/cover-letter/cv-and-cover-letter",
  "/content-categories/cover-letter/cover-letter-for-fresh-graduates",
  "/content-categories/resume-examples/software-engineer-resume-example-2026",
  "/content-categories/resume-examples/accountant-resume-example-2026",
  "/content-categories/resume-examples/teacher-resume-example-2026",
  "/content-categories/resume-examples/sales-executive-resume-example-2026",
  "/content-categories/resume-examples/graphic-designer-resume-example-2026",
  "/content-categories/resume-examples/customer-service-representative-resume-example-2026",
  "/content-categories/resume-examples/hr-manager-resume-example-2026",
  "/content-categories/resume-examples/textile-merchandiser-resume-example-2026",
  "/content-categories/resume-examples/production-manager-resume-example-2026",
  "/content-categories/resume-examples/data-entry-operator-resume-example-2026",
  "/content-categories/resume-examples/bank-job-cv-format-in-pakistan-2026",
  "/content-categories/resume-examples/nurse-cv-example-2026",
  "/content-categories/resume-examples/civil-engineer-cv-example-2026",
  "/content-categories/resume-examples/mechanical-engineer-cv-example-2026",
  "/content-categories/resume-examples/electrical-engineer-cv-example-2026",
  "/content-categories/resume-examples/office-assistant-cv-example-2026"
];

function readText(relativePath) {
  return fs.readFileSync(path.join(rootDir, relativePath), "utf8");
}

function normalizeRoute(route) {
  if (!route || route === "*") return null;
  const normalized = route.startsWith("/") ? route : `/${route}`;
  if (normalized.includes(":") || normalized.includes("*")) return null;
  if (normalized.startsWith("/cv-maker/blog/")) return null;
  if (normalized.startsWith("/ai-resume-builder/")) return null;
  if (normalized.startsWith("/resume-builder/")) return null;
  if (normalized.startsWith("/cover-letter-builder/")) return null;
  if (normalized.startsWith("/blog/")) return null;
  if (excludedPaths.has(normalized)) return null;
  if (normalized.startsWith("/admin")) return null;
  return normalized.replace(/\/$/, "") || "/";
}

function getRoutePathsFromApp() {
  const appSource = readText("src/App.jsx");
  const routes = [];
  const routePattern = /<Route\b[\s\S]*?\bpath=(["'`])([^"'`]+)\1/g;
  let match;

  while ((match = routePattern.exec(appSource)) !== null) {
    const route = normalizeRoute(match[2]);
    if (route) routes.push(route);
  }

  return routes;
}

function getBlogLinksFromSource() {
  const sourceFiles = [
    path.join(srcDir, "pages", "Blog.jsx"),
    path.join(srcDir, "blogs", "ResumeGuideArticle.jsx")
  ];
  const links = [];
  const linkPattern = /\bto=(["'`])(\/blog\/[^"'`]+)\1/g;

  for (const sourceFile of sourceFiles) {
    if (!fs.existsSync(sourceFile)) continue;
    const source = fs.readFileSync(sourceFile, "utf8");
    let match;

    while ((match = linkPattern.exec(source)) !== null) {
      const route = normalizeRoute(match[2]);
      if (route) links.push(route);
    }
  }

  return links;
}

function getChangefreq(route) {
  if (
    route === "/" ||
    route === "/templates" ||
    route === "/cv-maker" ||
    route === "/ai-resume-builder" ||
    route === "/resume-builder" ||
    route === "/cover-letter-builder" ||
    route === "/cv-maker/templates" ||
    route === "/blog" ||
    route === "/content-categories" ||
    route === "/content-categories/resume-guides" ||
    route === "/content-categories/resume-examples" ||
    route === "/content-categories/cv-maker-guides" ||
    route === "/content-categories/career-advice" ||
    route === "/content-categories/international-career" ||
    route === "/content-categories/cover-letter"
  ) return "weekly";
  if (route === "/policies" || route === "/contact") return "yearly";
  return "monthly";
}

function getPriority(route) {
  if (priorityByPath.has(route)) return priorityByPath.get(route);
  if (route.startsWith("/content-categories/")) return "0.7";
  return "0.7";
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildSitemap(routes) {
  const urls = routes
    .map((route) => {
      const loc = route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;

      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${getChangefreq(route)}</changefreq>
    <priority>${getPriority(route)}</priority>
  </url>`;
    })
    .join("\n\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${urls}

</urlset>
`;
}

const routes = Array.from(
  new Set([...getRoutePathsFromApp(), ...getBlogLinksFromSource(), ...contentCategoryRoutes])
).sort(
  (a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    if (a === "/blog") return b.startsWith("/blog/") ? -1 : a.localeCompare(b);
    if (b === "/blog") return a.startsWith("/blog/") ? 1 : a.localeCompare(b);
    return a.localeCompare(b);
  }
);

const sitemapPath = path.join(publicDir, "sitemap.xml");
fs.writeFileSync(sitemapPath, buildSitemap(routes));

console.log(`Generated sitemap.xml with ${routes.length} URLs.`);
