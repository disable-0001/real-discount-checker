# Is de korting echt?

Een korting is echt als de prijs van vandaag lager is dan de gebruikelijke prijs van hetzelfde product bij dezelfde winkel in de afgelopen weken. De doorgestreepte prijs bewijst dat niet. Op Black Friday 2026 beloofden de doorgestreepte prijzen van 66.791 sneakers een mediane korting van 30%. Vergeleken met de gebruikelijke prijs in oktober was de echte besparing 12%.

**[Open de rekenhulp](https://disable-0001.github.io/real-discount-checker/nl/)**: Vergelijk de actieprijs met eerdere prijzen van hetzelfde product, niet met de doorgestreepte prijs. Gratis rekenhulp, zonder account.

![Is de korting echt? Bereken de echte korting](docs/img/nl.png)

## Voorbeeld

Een winkel verkoopt een sneaker voor € 91 met een doorgestreepte prijs van € 130. Het label belooft 30%. De afgelopen weken kostte hij 100, 100, 100, 95, 88 en 110 euro. De gebruikelijke prijs is € 100, dus de echte besparing is 9%. De winkel vroeg de laatste 30 dagen al eens € 88, dus het is geen nieuw laagtepunt.

## In vijf stappen controleren of een korting echt is

1. Noteer de prijs van het product vandaag, in jouw maat.
2. Zoek op wat dezelfde winkel de afgelopen weken vroeg: een prijsgeschiedenis, de e-mail van een oude bestelling of een bewaarde kopie van de pagina.
3. Neem de middelste prijs van die lijst. Dat is de gebruikelijke prijs.
4. Reken uit: (gebruikelijke prijs − prijs vandaag) ÷ gebruikelijke prijs × 100. Dat is de echte korting.
5. Vergelijk de prijs van vandaag met andere winkels. Een echte korting bij de ene winkel kan duurder zijn dan de normale prijs bij een andere.

## Wat onze prijsonderzoeken laten zien

- Eén op de drie sneakers in de aanbieding op Black Friday 2026 kostte evenveel als in oktober of meer. [hypeibiza.com](https://hypeibiza.com/data/black-friday-2026)
- Een maand voor Black Friday was 30% van 68.413 sneakers met een doorgestreepte prijs in de 30 dagen ervoor al eens goedkoper bij dezelfde winkel. Slechts 3% stond op de laagste prijs. [hypeibiza.com](https://hypeibiza.com/data/black-friday)
- Op 16 december 2026 kostte 48% van de sneakers die op Black Friday in de aanbieding waren meer, 18% minder en 35% evenveel. [hypeibiza.com](https://hypeibiza.com/data/christmas-2026)
- De laagste prijs is niet altijd de prijs van jouw maat. Bij 31,5% van 4.202 sneakers kost herenmaat 42 of damesmaat 39 meer: mediaan € 15,03. [hypeibiza.com](https://hypeibiza.com/data/size-price)
- De duurste winkel vraagt voor dezelfde sneaker in de mediaan 38% meer dan de goedkoopste. [hypeibiza.com](https://hypeibiza.com/data/price-spread)

[Open data van de onderzoeken](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## De 30-dagenregel in de Europese Unie

Als een winkel een prijsverlaging aankondigt, moet hij de vorige prijs vermelden: de laagste prijs die hij heeft gevraagd in een periode van ten minste 30 dagen vóór de verlaging (artikel 6 bis van Richtlijn 98/6/EG). In zaak C-330/23 zei het Hof van Justitie dat het percentage op basis van die prijs moet worden berekend. Landen kunnen uitzonderingen maken, bijvoorbeeld voor producten die snel bederven. Een adviesprijs is een andere referentie. Deze pagina rekent; ze zegt niet dat een winkel een regel overtreedt. [Richtlijn 98/6/EG](https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:01998L0006-20220528), [Arrest C-330/23 (persbericht, in het Engels)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152en.pdf).

## Gebruiken in een terminal of in je code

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

## Andere talen

[English](README.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

Gemaakt door [HYPEIBIZA](https://hypeibiza.com/en), een prijsvergelijker voor sneakers (site in het Engels, Spaans, Frans en Duits). De productpagina's vergelijken de prijs van vandaag met de gebruikelijke prijs van de laatste 90 dagen.

MIT
