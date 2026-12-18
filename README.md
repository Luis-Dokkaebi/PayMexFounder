# PayMexFounder

Founder Milestone Map — 20 startups PAY MEX × KIILONOVA (grupos A PAY MEX, B KIILONOVA, C Bitinvestment, D Onchain), presentadas como demo de orquestación (PAY MEX FINANCE).

> **SIMULACIÓN — NO SON RESULTADOS.** El mapa muestra el trabajo que falta, no logros. Ninguna conexión real a bancos, blockchains, exchanges, ERPs ni proveedores.

## Qué contiene

| Ruta | Contenido |
| --- | --- |
| `index.html` | Página estática (sin build). |
| `n4/` | Motor compartido `finance-n4`, idéntico al de Pay-Mex-Pro y YC-Pay-Mex. |
| `site/startups.js` | Fichas de las 20 startups (cliente, comprador, canales, métricas, precio, economía unitaria, regulación, riesgos, agentes, mercados). |
| `site/data.js` | Construye los escenarios: mapa de hitos 0–15 (ARR = clientes × precio × 12), Investment Snapshot, economía conservador/base/optimista, mercados, 90 días y secciones globales (portafolio, priorización, comparador, mapa consolidado, roadmap maestro, data room, informe). |
| `site/boot.js` | Arranque del motor. |
| `brand/` | Logos PAYMEX BTC. |
| `vercel.json` | Cabeceras de seguridad y CSP. |

## Correr local

```bash
python3 -m http.server 8080
```
