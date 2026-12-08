# Práctica 8 · Pipeline verde + URL viva

**Mario Soler** · Ingeniería de Software II

## URL pública

🌐 **https://mariosoler21.github.io/isw2-practicas/**

La app es una calculadora del cobro de una consulta médica (tarifa, descuentos por edad y seguro, exámenes e ISV). Reutiliza las reglas de negocio de `sano.js` de la práctica 5. Se sirve por HTTPS desde GitHub Pages.

## Run en verde

![Run verde de GitHub Actions](run-verde.png)

Historial de runs: https://github.com/MarioSoler21/isw2-practicas/actions

## Qué corre el pipeline

Archivo: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)

| Cuándo | Job | Qué hace |
|---|---|---|
| `push` a `main` o `feature/**`, y cada PR hacia `main` | **Tests (node --test)** | Instala Node 22 y corre los tests de la práctica 5 (`enfermo.js` / `sano.js`) y de la práctica 8 (`consulta.test.js`). Si un test falla, el run queda en rojo. |
| Solo en `push` a `main`, y solo si los tests pasaron | **Deploy a GitHub Pages** | Arma la carpeta `_site` con `index.html` y `consulta.js`, la sube como artefacto y la publica en GitHub Pages. |

Así ningún cambio llega a la URL pública sin pasar antes por los tests.

## Flujo de trabajo

1. Rama `feature/practica-8` creada desde `main`.
2. Commits pequeños: lógica, tests, interfaz, workflow, evidencia.
3. Pull request hacia `main`; el pipeline corre los tests en el PR.
4. Merge del PR → el pipeline corre en `main` y publica la app.

## Archivos

- [`consulta.js`](consulta.js) — lógica pura (funciona en el navegador y en Node)
- [`consulta.test.js`](consulta.test.js) — 9 tests con `node:test`
- [`index.html`](index.html) — interfaz web
