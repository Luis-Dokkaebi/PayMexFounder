# PayMexFounder

**BITINVESTMENT × KIILONOVA × PAY MEX — Autonomous Finance & Trade Venture Studio**

Plataforma mobile-first (siempre dentro de un teléfono) para presentar una propuesta de colaboración tecnológica, pilotos comerciales e inversión, con 22 tesis de venture building.

> Propuesta de colaboración — no es una oferta de inversión vinculante.
> Métricas, hitos y valoraciones: DEMO / NO SON RESULTADOS REALES.

## Pantallas

1. Home / Executive Brief
2. Gerardo & BitInvestment (solo fuentes públicas, con fecha de consulta)
3. Kiilonova (estado declarado por el fundador, demo de flujo de agentes)
4. Pay Mex (mapa México–China–Vietnam, flujo, módulos)
5. Pain Points / Hipótesis (12, con filtros)
6. 22 Startups (búsqueda, filtros, ficha A–T, recorrido de 19 hitos)
7. Investment Committee (scoring configurable, escenarios, dilución)
8. Roadmap / 90 días
9. Data Room
10. Sources & Assumptions
11. Métricas y definiciones (pestaña educativa)

## Clasificación de veracidad

Cada dato lleva una etiqueta: hecho público verificado, información del fundador, hipótesis comercial, propuesta / tesis o simulación. El contenido vive en `src/data/` separado de los componentes.

## Stack

- Next.js 16 (App Router, `output: "export"`) + React 19 + TypeScript estricto
- Sin dependencias adicionales, sin llamadas de red, sin claves API
- Estados de hitos en modo demo: `localStorage` del navegador, nunca salen del dispositivo

## Desarrollo

```bash
npm install
npm run dev
```

```bash
npm test          # pruebas unitarias de métricas (node:test)
npm run typecheck
npm run build     # genera out/ (sitio estático)
```

## Despliegue en Vercel

Proyecto Vercel: `paymexfounder`.

Opción A — Git: importa el repositorio en Vercel. Framework: Next.js. Build: `npm run build`. Output: `out`.

Opción B — CLI:

```bash
npx vercel deploy --prod
```

Cabeceras de seguridad en `vercel.json`.

## Estructura

```
app/                 layout, página y estilos globales
src/components/      shell del teléfono, panel lateral, UI compartida
src/screens/         pantallas
src/data/            contenido, 22 tesis, hitos, fuentes
src/lib/             cálculos (MRR, ARR, CAC, LTV, dilución), exportación TXT
public/brand/        logotipo e isotipo PAYMEX BTC
tests/               pruebas unitarias
```
