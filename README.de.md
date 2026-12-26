# Ist der Rabatt echt?

Ein Rabatt ist echt, wenn der heutige Preis niedriger ist als der übliche Preis desselben Produkts im selben Shop in den letzten Wochen. Der Streichpreis beweist das nicht. Am Black Friday 2026 versprachen die Streichpreise von 66.791 Sneakern im Median 30 % Rabatt. Gegenüber dem üblichen Preis im Oktober betrug die echte Ersparnis 12 %.

**[Rechner öffnen](https://disable-0001.github.io/real-discount-checker/de/)**: Vergleiche den Angebotspreis mit den früheren Preisen desselben Produkts, nicht mit dem Streichpreis. Kostenloser Rechner ohne Konto.

![Ist der Rabatt echt? Rechner für den echten Rabatt](docs/img/de.png)

## Beispiel

Ein Shop verkauft einen Sneaker für 91 € mit einem Streichpreis von 130 €. Das Etikett verspricht 30 %. In den letzten Wochen kostete er 100, 100, 100, 95, 88 und 110 €. Der übliche Preis ist 100 €, die echte Ersparnis beträgt also 9 %. Der Shop hat in den letzten 30 Tagen schon 88 € verlangt, der Preis ist also kein Tiefstand.

## So prüfst du ein Angebot in fünf Schritten

1. Notiere den heutigen Preis des Produkts in deiner Größe.
2. Finde heraus, was derselbe Shop in den letzten Wochen verlangt hat: ein Preisverlauf, die E-Mail einer alten Bestellung oder eine gespeicherte Kopie der Seite.
3. Nimm den mittleren Preis dieser Liste. Das ist der übliche Preis.
4. Rechne: (üblicher Preis − heutiger Preis) ÷ üblicher Preis × 100. Das ist der echte Rabatt.
5. Vergleiche den heutigen Preis mit anderen Shops. Ein echter Rabatt in einem Shop kann teurer sein als der normale Preis in einem anderen.

## Was unsere Preisstudien zeigen

- Jeder dritte reduzierte Sneaker kostete am Black Friday 2026 so viel wie im Oktober oder mehr. [hypeibiza.com](https://hypeibiza.com/de/daten/black-friday-2026)
- Einen Monat vor dem Black Friday waren 30 % von 68.413 Sneakern mit Streichpreis in den 30 Tagen davor im selben Shop schon einmal günstiger. Nur 3 % waren auf einem Tiefstand. [hypeibiza.com](https://hypeibiza.com/de/daten/black-friday)
- Am 16. Dezember 2026 kosteten 48 % der am Black Friday reduzierten Sneaker mehr, 18 % weniger und 35 % gleich viel. [hypeibiza.com](https://hypeibiza.com/de/daten/weihnachten-2026)
- Der niedrigste Preis gilt nicht immer für deine Größe. Bei 31,5 % von 4.202 Sneakern kostet Herren 42 oder Damen 39 mehr: im Median 15,03 €. [hypeibiza.com](https://hypeibiza.com/de/daten/preis-nach-schuhgroesse)
- Der teuerste Shop verlangt im Median 38 % mehr als der günstigste für denselben Sneaker. [hypeibiza.com](https://hypeibiza.com/de/daten/preisspanne)

[Offene Daten der Studien](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## Die 30-Tage-Regel in der Europäischen Union

Wenn ein Shop eine Preisermäßigung bekannt gibt, muss er den vorherigen Preis angeben: den niedrigsten Preis, den er in einem Zeitraum von mindestens 30 Tagen vor der Ermäßigung verlangt hat (Artikel 6a der Richtlinie 98/6/EG). In der Rechtssache C-330/23 hat der Gerichtshof gesagt, dass ein Prozentsatz auf der Grundlage dieses Preises berechnet werden muss. Länder können Ausnahmen vorsehen, zum Beispiel für schnell verderbliche Waren. Die unverbindliche Preisempfehlung ist ein anderer Bezugspreis. Diese Seite rechnet; sie sagt nicht, dass ein Shop gegen eine Regel verstößt. [Richtlinie 98/6/EG](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:01998L0006-20220528), [Urteil C-330/23 (Pressemitteilung)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152de.pdf).

## Im Terminal oder im eigenen Code verwenden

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

## Andere Sprachen

[English](README.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md)

Erstellt von [HYPEIBIZA](https://hypeibiza.com/de), einem Preisvergleich für Sneaker. Die Produktseiten vergleichen den heutigen Preis mit dem üblichen Preis der letzten 90 Tage.

MIT
