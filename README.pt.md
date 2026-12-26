# O desconto é verdadeiro?

Um desconto é verdadeiro quando o preço de hoje é mais baixo do que o preço habitual do mesmo produto na mesma loja nas últimas semanas. O preço riscado não o prova. Na Black Friday de 2026, os preços riscados de 66 791 sapatilhas prometiam uma redução mediana de 30 %. Face ao preço habitual de outubro, a poupança real foi de 12 %.

**[Abrir a calculadora](https://disable-0001.github.io/real-discount-checker/pt/)**: Compare o preço em promoção com os preços anteriores do mesmo produto, não com o preço riscado. Calculadora grátis e sem conta.

![O desconto é verdadeiro? Calculadora de desconto real](docs/img/pt.png)

## Exemplo

Uma loja vende uma sapatilha por 91 € com um preço riscado de 130 €. A etiqueta promete 30 %. Nas últimas semanas custou 100, 100, 100, 95, 88 e 110 €. O preço habitual é 100 €, por isso a poupança real é de 9 %. A loja já a vendeu por 88 € nos últimos 30 dias, por isso o preço não é o mais baixo.

## Como saber se uma promoção é verdadeira em cinco passos

1. Anote o preço de hoje do produto, no seu tamanho.
2. Procure quanto pedia a mesma loja nas últimas semanas: um histórico de preços, o e-mail de uma encomenda antiga ou uma cópia guardada da página.
3. Fique com o preço do meio dessa lista. Esse é o preço habitual.
4. Calcule: (preço habitual − preço de hoje) ÷ preço habitual × 100. Esse é o desconto real.
5. Compare o preço de hoje com outras lojas. Um desconto verdadeiro numa loja pode custar mais do que o preço normal de outra.

## O que mostram os nossos estudos de preços

- Uma em cada três sapatilhas em promoção na Black Friday de 2026 custava o mesmo que em outubro ou mais. [hypeibiza.com](https://hypeibiza.com/data/black-friday-2026)
- Um mês antes da Black Friday, 30 % de 68 413 sapatilhas com preço riscado tinham estado mais baratas na mesma loja nalgum momento dos 30 dias anteriores. Só 3 % estavam no preço mais baixo. [hypeibiza.com](https://hypeibiza.com/data/black-friday)
- A 16 de dezembro de 2026, 48 % das sapatilhas em promoção na Black Friday custavam mais, 18 % custavam menos e 35 % custavam o mesmo. [hypeibiza.com](https://hypeibiza.com/data/christmas-2026)
- O preço mais baixo nem sempre é o do seu tamanho. Em 31,5 % de 4202 sapatilhas, o 42 de homem ou o 39 de mulher custa mais: uma mediana de 15,03 €. [hypeibiza.com](https://hypeibiza.com/data/size-price)
- A loja mais cara pede, em mediana, mais 38 % do que a mais barata pela mesma sapatilha. [hypeibiza.com](https://hypeibiza.com/data/price-spread)

[Dados abertos dos estudos](https://github.com/disable-0001/sneaker-price-data) (CSV, CC BY 4.0).

## A regra dos 30 dias na União Europeia

Quando uma loja anuncia uma redução de preço, deve indicar o preço anterior: o mais baixo que praticou durante um período de, pelo menos, 30 dias antes da redução (artigo 6.º-A da Diretiva 98/6/CE). No processo C-330/23, o Tribunal de Justiça disse que a percentagem deve ser calculada com base nesse preço. Os países podem prever exceções, por exemplo para produtos que se deterioram depressa. O preço recomendado é outra referência. Esta página faz contas; não diz que uma loja infringe uma regra. [Diretiva 98/6/CE](https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:01998L0006-20220528), [Acórdão C-330/23 (comunicado de imprensa)](https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152pt.pdf).

## Usar no terminal ou no seu código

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

## Outras línguas

[English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md)

Feito pela [HYPEIBIZA](https://hypeibiza.com/en), um comparador de preços de sapatilhas (site em inglês, espanhol, francês e alemão). As páginas de produto comparam o preço de hoje com o preço habitual dos últimos 90 dias.

MIT
