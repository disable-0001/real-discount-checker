// Real discount: today's price against the earlier prices of the same product at the same shop.
// The four groups are the ones of https://hypeibiza.com/data/black-friday-2026
const DAY = 864e5;

export function price(text) {
  let s = String(text).replace(/[^\d.,]/g, "");
  if (/[.,]\d{1,2}$/.test(s)) s = s.replace(/[.,](?=.*[.,])/g, "").replace(",", ".");
  else s = s.replace(/[.,]/g, "");
  const n = Number(s);
  return s && n > 0 ? n : null;
}

// One price per line, with or without a date: "2026-11-28 79.99", "28/11/2026 79,99" or "79,99". Day before month.
export function parse(text) {
  const rows = [];
  for (const line of String(text).split(/\r?\n/)) {
    const d = line.match(/(\d{4})-(\d{2})-(\d{2})/) ?? line.match(/(\d{1,2})[/.](\d{1,2})[/.](\d{4})/);
    const p = price(d ? line.replace(d[0], "").replace(/^[\s,;]+/, "") : line);
    const [y, m, day] = d ? (d[1].length === 4 ? d.slice(1) : [d[3], d[2], d[1]]) : [];
    if (p) rows.push({ date: d ? Date.UTC(y, m - 1, day) : null, price: p });
  }
  return rows;
}

const median = (a) => {
  const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const off = (from, to) => Math.round((1 - to / from) * 1000) / 10;

export function check(now, crossedOut, history, today = Date.now()) {
  if (!now || !history.length) return null;
  const recent = history.filter((r) => r.date === null || (r.date <= today && today - r.date <= 30 * DAY));
  const low = recent.length ? Math.min(...recent.map((r) => r.price)) : null;
  const usual = median(history.map((r) => r.price));
  const same = (a, b) => Math.abs(a - b) < 0.005;
  const verdict =
    now > usual && !same(now, usual) ? "dearer"
    : same(now, usual) ? "usual"
    : low === null ? "below_unknown"
    : now < low && !same(now, low) ? "new_low"
    : "below_usual";
  return {
    verdict, usual, low30: low,
    promised: crossedOut ? off(crossedOut, now) : null,
    real: off(usual, now),
    against_low30: low === null ? null : off(low, now),
  };
}

// node docs/discount.js <price today> <crossed-out price> <file with earlier prices> [today as YYYY-MM-DD]
if (globalThis.process?.argv?.[1]?.endsWith("discount.js")) {
  const [now, tag, file, day] = process.argv.slice(2);
  if (!file) { console.error("node docs/discount.js <price today> <crossed-out price> <file> [YYYY-MM-DD]"); process.exit(2); }
  const { readFileSync } = await import("node:fs");
  const r = check(price(now), price(tag), parse(readFileSync(file, "utf8")), day ? Date.parse(day) : Date.now());
  if (!r) { console.error("No price today or no earlier price found."); process.exit(1); }
  console.log(JSON.stringify(r, null, 2));
}
