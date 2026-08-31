import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: true,
  timeout: 60000,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 1400, deviceScaleFactor: 1 });
  await page.goto("http://127.0.0.1:5173/bank-job-clean", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await page.waitForSelector(".resume-a4.bjc-a4", { timeout: 60000 });
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const element = await page.$(".resume-a4.bjc-a4");
  await element.screenshot({ path: "public/images/simple-17.png" });
  await page.screenshot({ path: "preview-screenshots/bank-job-clean-header.png", fullPage: false });
  console.log("updated simple-17.png");
} finally {
  await browser.close();
}
