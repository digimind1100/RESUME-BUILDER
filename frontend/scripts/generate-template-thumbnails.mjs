import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer";

const templates = [
  { number: 22, route: "/web2-community-manager-with-photo", selector: ".wcm-page" },
  { number: 21, route: "/web3-senior-community-manager", selector: ".wcm-page" },
  { number: 20, route: "/web2-community-manager", selector: ".wcm-page" },
  { number: 1, route: "/teacher-elite", selector: ".resume-a4.te-a4" },
  { number: 2, route: "/clean-professional", selector: ".resume-a4.cp-a4" },
  { number: 3, route: "/creative-bold", selector: ".resume-a4.cb-a4" },
  { number: 4, route: "/minimal-accent", selector: ".resume-a4.ma-a4" },
  { number: 5, route: "/elegant-classic", selector: ".resume-a4.ec-a4" },
  { number: 6, route: "/medical-elites", selector: ".resume-a4.me-a4" },
  { number: 7, route: "/engineer-elites", selector: ".resume-a4.ee-a4" },
  { number: 8, route: "/soft-tech", selector: ".resume-a4.st-a4" },
  { number: 9, route: "/data-elite", selector: ".resume-a4.de-a4" },
  { number: 10, route: "/engineer-prime", selector: ".resume-a4.ep-a4" },
  { number: 11, route: "/aviation-pro", selector: ".resume-a4.av-a4" },
  { number: 15, route: "/florence-classic", selector: ".resume-a4.florence-page" },
  { number: 16, route: "/bank-job", selector: ".resume-a4.bj-a4" },
  { number: 17, route: "/bank-job-clean", selector: ".resume-a4.bjc-a4" },
  { number: 18, route: "/bank-job-clean-without-profile-image", selector: ".resume-a4.bjcn-a4" },
];

const baseUrl = process.env.THUMBNAIL_BASE_URL || "http://127.0.0.1:5173";
const outputDir = path.resolve("public/images");

const browser = await puppeteer.launch({
  headless: true,
  timeout: 60000,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

try {
  await fs.mkdir(outputDir, { recursive: true });

  for (const template of templates) {
    const page = await browser.newPage();
    await page.setViewport({
      width: 1600,
      height: 1800,
      deviceScaleFactor: 2,
    });

    await page.goto(`${baseUrl}${template.route}`, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });

    await page.addStyleTag({
      content: `
        .no-pdf,
        button,
        .edit-toggle,
        [class*="buttons"],
        [class*="tabs"],
        [class*="qr-form"],
        .mobile-edit-notice,
        .resume-watermark {
          display: none !important;
        }

        body {
          margin: 0 !important;
          background: #ffffff !important;
        }

        [contenteditable="true"],
        input,
        textarea {
          outline: none !important;
          box-shadow: none !important;
          caret-color: transparent !important;
        }
      `,
    });

    await page.waitForSelector(template.selector, {
      timeout: 60000,
      visible: true,
    });
    await page.evaluate((selector) => {
      document.querySelector(selector)?.scrollIntoView({
        block: "center",
        inline: "center",
      });
    }, template.selector);
    await new Promise((resolve) => setTimeout(resolve, 700));

    const element = await page.$(template.selector);
    const extension = template.number === 20 ? "svg" : "png";
    const outputPath = path.join(outputDir, `simple-${template.number}.${extension}`);
    if (extension === "svg") {
      await fs.writeFile(outputPath, await element.evaluate(node => node.outerHTML));
    } else {
      await element.screenshot({ path: outputPath });
    }
    await page.close();

    console.log(`updated simple-${template.number}.${extension}`);
  }
} finally {
  await browser.close();
}
