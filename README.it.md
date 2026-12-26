# Lo sconto è vero?

Uno sconto è vero quando il prezzo di oggi è più basso del prezzo abituale dello stesso prodotto nello stesso negozio nelle ultime settimane. Il prezzo barrato non lo dimostra. Al Black Friday 2026 i prezzi barrati di 66.791 sneaker promettevano una riduzione mediana del 30%. Rispetto al prezzo abituale di ottobre, il risparmio reale era del 12%.

**[Apri il calcolatore](https://disable-0001.github.io/real-discount-checker/it/)**: Confronta il prezzo in offerta con i prezzi precedenti dello stesso prodotto, non con il prezzo barrato. Calcolatore gratuito, senza account.

![Lo sconto è vero? Calcolatore dello sconto reale](docs/img/it.png)

## Esempio

Un negozio vende una sneaker a 91 € con un prezzo barrato di 130 €. L'etichetta promette il 30%. Nelle ultime settimane è costata 100, 100, 100, 95, 88 e 110 €. Il prezzo abituale è 100 €, quindi il risparmio reale è del 9%. Il negozio l'ha già venduta a 88 € negli ultimi 30 giorni, quindi non è un nuovo minimo.

## Come capire se uno sconto è vero in cinque passi

1. Annota il prezzo di oggi del prodotto, nella tua taglia.
2. Cerca quanto chiedeva lo stesso negozio nelle ultime settimane: uno storico dei prezzi, l'e-mail di un vecchio ordine o una copia salvata della pagina.
3. Prendi il prezzo centrale di quella lista. È il prezzo abituale.
4. Calcola: (prezzo abituale − prezzo di oggi) ÷ prezzo abituale × 100. È lo sconto reale.
5. Confronta il prezzo di oggi con altri negozi. Uno sconto vero in un negozio può costare più del prezzo normale in un altro.

## Che cosa mostrano i nostri studi sui prezzi

- Una sneaker in offerta su tre al Black Friday 2026 costava come a ottobre o di più. [hypeibiza.com](https://hypeibiza.com/data/black-friday-2026)
- Un mese prima del Black Friday, il 30% di 68.413 sneaker con prezzo barrato era costato meno nello stesso negozio in qualche momento dei 30 giorni precedenti. Solo il 3% era al prezzo più basso. [hypeibiza.com](https://hypeibiza.com/data/black-friday)
- Il 16 dicembre 2026, il 48% delle sneaker in offerta al Black Friday costava di più, il 18% costava meno e il 35% costava lo stesso. [hypeibiza.com](https://hypeibiza.com/data/christmas-2026)
- Il prezzo più basso non è sempre quello della tua taglia. Per il 31,5% di 4.202 sneaker, il 42 da uomo o il 39 da donna costa di più: 15,03 € in mediana. [hypeibiza.com](https://hypeibiza.com/data/size-price)
- Il negozio più caro chiede in mediana il 38% in più del più economico per la stessa sneaker. [hypeibiza.com](https://hypeibiza.com/data/price-spread)

[Dati aperti degli studi](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## La regola dei 30 giorni nell'Unione europea

Quando un negozio annuncia una riduzione, deve indicare il prezzo precedente: il più basso che ha applicato in un periodo di almeno 30 giorni prima della riduzione (articolo 6 bis della direttiva 98/6/CE). Nella causa C-330/23 la Corte di giustizia ha detto che la percentuale va calcolata su quel prezzo. I Paesi possono prevedere eccezioni, per esempio per i prodotti che si deteriorano in fretta. Il prezzo consigliato è un altro riferimento. Questa pagina fa un calcolo; non dice che un negozio viola una regola. [Direttiva 98/6/CE](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:01998L0006-20220528), [Sentenza C-330/23 (comunicato stampa)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152it.pdf).

## Usarlo nel terminale o nel tuo codice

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

## Altre lingue

[English](README.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Nederlands](README.nl.md)

Creato da [HYPEIBIZA](https://hypeibiza.com/en), un comparatore di prezzi di sneaker (sito in inglese, spagnolo, francese e tedesco). Le pagine dei prodotti confrontano il prezzo di oggi con quello abituale degli ultimi 90 giorni.

MIT
