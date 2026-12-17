// Draws the 12 social covers into public/og. Needs Playwright, which is not a project dependency:
//   PLAYWRIGHT=/path/to/node_modules/playwright/index.mjs node scripts/covers.mjs
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { content } from '../src/content/index.ts';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const at = (p) => fileURLToPath(new URL(p, import.meta.url));
mkdirSync(at('../public/og'), { recursive: true });
const example = { uk: 'Приклад: 12 авто на місяць, 30 і 45 днів до продажу', pl: 'Przykład: 12 aut miesięcznie, 30 i 45 dni do sprzedaży', en: 'Example: 12 cars a month, 30 and 45 days to sale' };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('./covers.html', import.meta.url).href);
for (const [lang, c] of Object.entries(content)) {
  const covers = {
    home: [c.name, c.home.role],
    stock: [c.stock.title, example[lang]],
    ai: [c.home.expertise.items.find((s) => s.key === 'ai').title, c.name],
    press: [c.name, c.press.topics.items[0].split(/(?<=[.?])\s/)[0]],
  };
  for (const [key, [title, line]] of Object.entries(covers)) {
    await page.evaluate(([title, line]) => {
      document.querySelector('h1').textContent = title;
      document.querySelector('p').textContent = line;
      document.body.className = title.length > 24 ? 'long' : '';
    }, [title, line]);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: at(`../public/og/${key}-${lang}.jpg`), type: 'jpeg', quality: 86 });
  }
}
await browser.close();
