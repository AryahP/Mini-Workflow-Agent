import express from "express";
import { z } from "zod";
import { chromium, Browser, Page } from "playwright";

const app = express();
app.use(express.json());

let browser: Browser | null = null;
let page: Page | null = null;

async function ensurePage(): Promise<Page> {
  if (page) return page;

  browser = await chromium.launch({ headless: false });
  const ctx = await browser.newContext();
  page = await ctx.newPage();
  return page;
}

// ---------- Schemas ----------
const NavigateSchema = z.object({ url: z.string().url() });
const ClickSchema = z.object({ testid: z.string().min(1) });
const TypeSchema = z.object({ testid: z.string().min(1), text: z.string() });
const PressSchema = z.object({ key: z.string().min(1) });

type DomElement = {
  testid: string;
  tag: string;
  role: string;
  text: string;
  ariaLabel: string;
  placeholder: string;
  value: string;
  checked: boolean | null;
  disabled: boolean;
};

function selectorForTestId(testid: string) {
  return `[data-testid="${testid}"]`;
}

// ---------- Tools ----------
app.post("/tool/navigate", async (req, res) => {
  const { url } = NavigateSchema.parse(req.body);
  const p = await ensurePage();
  await p.goto(url, { waitUntil: "domcontentloaded" });
  res.json({ ok: true, url: p.url(), title: await p.title() });
});

app.post("/tool/extract_dom", async (_req, res) => {
  const p = await ensurePage();

  const elements = await p.evaluate(() => {
    function isVisible(el: HTMLElement) {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return (
        style.visibility !== "hidden" &&
        style.display !== "none" &&
        rect.width > 0 &&
        rect.height > 0
      );
    }

    const nodes = Array.from(document.querySelectorAll("[data-testid]")) as HTMLElement[];

    const out = nodes
      .filter((el) => isVisible(el))
      .slice(0, 200) // cap to keep snapshots small
      .map((el) => {
        const testid = el.getAttribute("data-testid") || "";
        const tag = el.tagName.toLowerCase();
        const role = el.getAttribute("role") || tag;

        const ariaLabel = el.getAttribute("aria-label") || "";
        const text = (el.innerText || "").trim();

        const isInput =
          tag === "input" || tag === "textarea" || tag === "select";

        const placeholder =
          (isInput && (el as HTMLInputElement).placeholder) || "";

        const value =
          isInput ? ((el as HTMLInputElement).value || "") : "";

        const checked =
          tag === "input" &&
          ((el as HTMLInputElement).type === "checkbox" ||
            (el as HTMLInputElement).type === "radio")
            ? (el as HTMLInputElement).checked
            : null;

        const disabled = (el as any).disabled === true;

        return {
          testid,
          tag,
          role,
          text,
          ariaLabel,
          placeholder,
          value,
          checked,
          disabled
        };
      });

    return out;
  });

  res.json({
    ok: true,
    url: p.url(),
    title: await p.title(),
    elements: elements as DomElement[]
  });
});

app.post("/tool/click", async (req, res) => {
  const { testid } = ClickSchema.parse(req.body);
  const p = await ensurePage();
  const sel = selectorForTestId(testid);

  await p.waitForSelector(sel, { state: "visible", timeout: 5000 });
  await p.click(sel, { timeout: 5000 });

  res.json({ ok: true });
});

app.post("/tool/type", async (req, res) => {
  const { testid, text } = TypeSchema.parse(req.body);
  const p = await ensurePage();
  const sel = selectorForTestId(testid);

  await p.waitForSelector(sel, { state: "visible", timeout: 5000 });

  // Use fill for deterministic input
  await p.fill(sel, text, { timeout: 5000 });

  res.json({ ok: true });
});

app.post("/tool/press", async (req, res) => {
  const { key } = PressSchema.parse(req.body);
  const p = await ensurePage();
  await p.keyboard.press(key);
  res.json({ ok: true });
});

app.post("/tool/reset", async (_req, res) => {
  // Hard reset the browser for clean eval runs
  try {
    if (page) await page.close().catch(() => {});
    if (browser) await browser.close().catch(() => {});
  } finally {
    page = null;
    browser = null;
  }
  res.json({ ok: true });
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.listen(3001, () => {
  console.log("browser tools server on http://localhost:3001");
});
