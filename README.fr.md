# La promo est-elle vraie ?

Une remise est réelle si le prix du jour est plus bas que le prix habituel du même produit dans la même boutique au cours des dernières semaines. Le prix barré ne le prouve pas. Au Black Friday 2026, les prix barrés de 66 791 baskets promettaient une baisse médiane de 30 %. Par rapport au prix habituel d'octobre, l'économie réelle était de 12 %.

**[Ouvrir le calculateur](https://disable-0001.github.io/real-discount-checker/fr/)**: Comparez le prix soldé avec les anciens prix du même produit, pas avec le prix barré. Calculateur gratuit, sans compte.

![La promo est-elle vraie ? Calculateur de remise réelle](docs/img/fr.png)

## Exemple

Une boutique vend une basket 91 € avec un prix barré de 130 €. L'étiquette promet 30 %. Ces dernières semaines, elle a coûté 100, 100, 100, 95, 88 et 110 €. Le prix habituel est de 100 €, donc l'économie réelle est de 9 %. La boutique l'a déjà vendue 88 € au cours des 30 derniers jours, donc ce n'est pas son prix le plus bas.

## Comment savoir si une promotion est vraie en cinq étapes

1. Notez le prix du jour du produit, dans votre pointure.
2. Cherchez le prix que la même boutique demandait ces dernières semaines : un historique de prix, l'e-mail d'une ancienne commande ou une copie de la page.
3. Prenez le prix du milieu de cette liste. C'est le prix habituel.
4. Calculez : (prix habituel − prix du jour) ÷ prix habituel × 100. C'est la remise réelle.
5. Comparez le prix du jour avec d'autres boutiques. Une vraie remise dans une boutique peut coûter plus que le prix normal d'une autre.

## Ce que montrent nos études de prix

- Une basket en promotion sur trois au Black Friday 2026 coûtait autant qu'en octobre ou plus. [hypeibiza.com](https://hypeibiza.com/fr/donnees/black-friday-2026)
- Un mois avant le Black Friday, 30 % de 68 413 baskets avec un prix barré avaient été moins chères dans la même boutique au cours des 30 jours précédents. Seules 3 % étaient à leur prix le plus bas. [hypeibiza.com](https://hypeibiza.com/fr/donnees/black-friday)
- Le 16 décembre 2026, 48 % des baskets en promotion au Black Friday coûtaient plus cher, 18 % moins cher et 35 % autant. [hypeibiza.com](https://hypeibiza.com/fr/donnees/noel-2026)
- Le prix le plus bas n'est pas toujours celui de votre pointure. Pour 31,5 % de 4 202 baskets, le 42 homme ou le 39 femme coûte plus cher : 15,03 € en médiane. [hypeibiza.com](https://hypeibiza.com/fr/donnees/prix-par-pointure)
- La boutique la plus chère demande en médiane 38 % de plus que la moins chère pour la même basket. [hypeibiza.com](https://hypeibiza.com/fr/donnees/ecart-de-prix)

[Données ouvertes des études](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## La règle des 30 jours dans l'Union européenne

Quand une boutique annonce une réduction, elle doit indiquer le prix antérieur : le plus bas qu'elle a pratiqué pendant une période d'au moins 30 jours avant la réduction (article 6 bis de la directive 98/6/CE). Dans l'affaire C-330/23, la Cour de justice a dit que le pourcentage doit être calculé à partir de ce prix. Les pays peuvent prévoir des exceptions, par exemple pour les produits qui s'abîment vite. Le prix conseillé est une autre référence. Cette page calcule ; elle ne dit pas qu'une boutique enfreint une règle. [Directive 98/6/CE](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:01998L0006-20220528), [Arrêt C-330/23 (communiqué de presse)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152fr.pdf).

## L'utiliser dans un terminal ou dans votre code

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

## Autres langues

[English](README.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md)

Réalisé par [HYPEIBIZA](https://hypeibiza.com/fr), un comparateur de prix de baskets. Ses fiches comparent le prix du jour avec le prix habituel des 90 derniers jours.

MIT
