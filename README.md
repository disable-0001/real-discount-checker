# Is this discount real?

A discount is real when today's price is lower than the usual price of the same product at the same shop in the last weeks. The crossed-out price does not show that. On Black Friday 2026 the crossed-out prices of 66,791 trainers promised a median reduction of 30%. Against the usual October price, the real saving was 12%.

**[Open the calculator](https://disable-0001.github.io/real-discount-checker/)**: Compare a sale price with the earlier prices of the same product, not with the crossed-out price. Free calculator, no account.

![Is this discount real? Real discount calculator](docs/img/en.png)

## Example

A shop sells a trainer for 91 euros with a crossed-out price of 130 euros. The label promises 30%. In the last weeks the trainer cost 100, 100, 100, 95, 88 and 110 euros. The usual price is 100 euros, so the real saving is 9%. The shop already asked 88 euros in the last 30 days, so the price is not a new low.

## How to check a discount in five steps

1. Write down the price of the product today, in your size.
2. Find what the same shop asked in the last weeks. Use a price history, an old order mail or a saved copy of the page.
3. Take the middle price of that list. That is the usual price.
4. Calculate: (usual price − price today) ÷ usual price × 100. That is the real discount.
5. Compare the price today with other shops. A real discount at one shop can still be dearer than the normal price at another.

## What our price studies show

- One in three products on sale on Black Friday 2026 cost the same as in October or more. [hypeibiza.com](https://hypeibiza.com/data/black-friday-2026)
- One month before Black Friday, 30% of 68,413 trainers with a crossed-out price were cheaper at the same shop at some time in the 30 days before. Only 3% were at a new low. [hypeibiza.com](https://hypeibiza.com/data/black-friday)
- On 16 December 2026, 48% of the trainers that were on sale on Black Friday cost more, 18% cost less and 35% cost the same. [hypeibiza.com](https://hypeibiza.com/data/christmas-2026)
- The lowest price is not always the price of your size. For 31.5% of 4,202 trainers, men's EU 42 or women's EU 39 costs more: a median of 15.03 euros. [hypeibiza.com](https://hypeibiza.com/data/size-price)
- The dearest shop asks a median of 38% more than the cheapest shop for the same trainer. [hypeibiza.com](https://hypeibiza.com/data/price-spread)

[Open data of the studies](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## The 30-day rule in the European Union

When a shop announces a price reduction, it must show the prior price: the lowest price that it applied in a period of at least 30 days before the reduction (Article 6a of Directive 98/6/EC). In case C-330/23 the Court of Justice said that a percentage must be calculated from that price. Countries can make exceptions, for example for goods that spoil fast. A recommended retail price is a different reference. This page calculates; it does not say that a shop breaks a rule. [Directive 98/6/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:01998L0006-20220528), [Judgment C-330/23 (press release)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152en.pdf).

## Use it in a terminal or in your code

```bash
node docs/discount.js 91 130 example.csv 2026-11-27
```

```json
{ "verdict": "below_usual", "usual": 100, "low30": 88, "promised": 30, "real": 9, "against_low30": -3.4 }
```

```js
import { check, parse } from "./docs/discount.js";
check(91, 130, parse("2026-11-17 88\n2026-11-24 110\n100"));
```

## Other languages

[Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md)

Made by [HYPEIBIZA](https://hypeibiza.com/en), a price comparison site for sneakers. Its product pages compare the price of today with the usual price of the last 90 days.

MIT
