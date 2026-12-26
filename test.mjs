import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { check, parse, price } from "./docs/discount.js";
assert.equal(price("1.299,00 €"), 1299); assert.equal(price("1,299.50"), 1299.5); assert.equal(price("79,9"), 79.9);
assert.equal(price("1.299"), 1299); assert.equal(price("abc"), null);
const h = parse(readFileSync(new URL("example.csv", import.meta.url), "utf8")), day = Date.parse("2026-11-27");
assert.equal(h.length, 6);
assert.deepEqual(check(91, 130, h, day), { verdict: "below_usual", usual: 100, low30: 88, promised: 30, real: 9, against_low30: -3.4 });
assert.equal(check(79, 130, h, day).verdict, "new_low");
assert.equal(check(100, 130, h, day).verdict, "usual");
assert.equal(check(105, 130, h, day).verdict, "dearer");
assert.equal(check(88, null, h, day).verdict, "below_usual"); // the same as the lowest price is not a new low
assert.equal(check(80, null, parse("100\n100"), day).low30, 100); // without dates every price counts
assert.equal(check(80, null, [], day), null);
assert.equal(check(80, null, parse("2026-01-01 100"), day).verdict, "below_unknown"); // no price in the last 30 days
assert.deepEqual(parse("28/11/2026 79,99\n2026-11-28;79.99").map((r) => [r.date, r.price]), Array(2).fill([Date.parse("2026-11-28"), 79.99]));
console.log("ok");
