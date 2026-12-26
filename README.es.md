# ¿El descuento es real?

Un descuento es real si el precio de hoy es más bajo que el precio habitual del mismo producto en la misma tienda durante las últimas semanas. El precio tachado no lo demuestra. En el Black Friday de 2026, los precios tachados de 66.791 zapatillas prometían una rebaja mediana del 30 %. Frente al precio habitual de octubre, el ahorro real fue del 12 %.

**[Abrir la calculadora](https://disable-0001.github.io/real-discount-checker/es/)**: Compara el precio rebajado con lo que costaba antes el mismo producto, no con el precio tachado. Calculadora gratis y sin cuenta.

![¿El descuento es real? Calculadora de descuento real](docs/img/es.png)

## Ejemplo

Una tienda vende una zapatilla por 91 € con un precio tachado de 130 €. La etiqueta promete un 30 %. En las últimas semanas costó 100, 100, 100, 95, 88 y 110 €. El precio habitual es 100 €, así que el ahorro real es del 9 %. La tienda ya la vendió por 88 € en los últimos 30 días, así que el precio no es un mínimo.

## Cómo saber si una oferta es verdadera en cinco pasos

1. Apunta el precio de hoy del producto, en tu talla.
2. Busca cuánto pedía la misma tienda en las últimas semanas: un historial de precios, el correo de un pedido antiguo o una copia guardada de la página.
3. Quédate con el precio del medio de esa lista. Ese es el precio habitual.
4. Calcula: (precio habitual − precio de hoy) ÷ precio habitual × 100. Ese es el descuento real.
5. Compara el precio de hoy con otras tiendas. Una rebaja real en una tienda puede costar más que el precio normal de otra.

## Lo que muestran nuestros estudios de precios

- Una de cada tres zapatillas rebajadas en el Black Friday de 2026 costaba lo mismo que en octubre o más. [hypeibiza.com](https://hypeibiza.com/es/datos/black-friday-2026)
- Un mes antes del Black Friday, el 30 % de 68.413 zapatillas con precio tachado había estado más barata en la misma tienda en algún momento de los 30 días anteriores. Solo el 3 % marcaba un mínimo. [hypeibiza.com](https://hypeibiza.com/es/datos/black-friday)
- El 16 de diciembre de 2026, el 48 % de las zapatillas rebajadas en el Black Friday costaba más, el 18 % costaba menos y el 35 % costaba lo mismo. [hypeibiza.com](https://hypeibiza.com/es/datos/navidad-2026)
- El precio más bajo no siempre es el de tu talla. En el 31,5 % de 4.202 zapatillas, la 42 de hombre o la 39 de mujer cuesta más: una mediana de 15,03 €. [hypeibiza.com](https://hypeibiza.com/es/datos/precio-por-talla)
- La tienda más cara pide de mediana un 38 % más que la más barata por la misma zapatilla. [hypeibiza.com](https://hypeibiza.com/es/datos/diferencia-de-precio)

[Datos abiertos de los estudios](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## La regla de los 30 días en la Unión Europea

Cuando una tienda anuncia una rebaja, debe indicar el precio anterior: el más bajo que aplicó durante un periodo de al menos 30 días antes de la rebaja (artículo 6 bis de la Directiva 98/6/CE). En el asunto C-330/23, el Tribunal de Justicia dijo que el porcentaje debe calcularse sobre ese precio. Los países pueden prever excepciones, por ejemplo para productos que caducan rápido. El precio recomendado es otra referencia. Esta página calcula; no dice que una tienda incumpla ninguna norma. [Directiva 98/6/CE](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:01998L0006-20220528), [Sentencia C-330/23 (nota de prensa)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152es.pdf).

## Úsalo en la terminal o en tu código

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

## Otros idiomas

[English](README.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md)

Hecho por [HYPEIBIZA](https://hypeibiza.com/), un comparador de precios de zapatillas. Sus fichas comparan el precio de hoy con el precio habitual de los últimos 90 días.

MIT
