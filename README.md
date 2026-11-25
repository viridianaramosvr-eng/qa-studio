# QA Studio · Calidad de contacto con IA

**Prototipo funcional para evaluar llamadas y chats de un centro de contacto con IA (Claude), donde la IA propone y el supervisor decide.**

*AI-assisted quality assurance for contact centers: Claude scores each interaction against a weighted scorecard with evidence, a human supervisor confirms or adjusts, and the dashboard tracks quality, calibration and evaluator bias. Spanish UI.*

> **Aviso:** todos los datos, nombres, montos, productos y la empresa “DemoFin” son **ficticios**. Esta es una versión de portafolio de un caso de estudio; no contiene información de ninguna organización real.

![Tablero](screenshots/04-tablero.png)

---

## El problema

En muchos centros de contacto la calidad se mide con pocas muestras, criterios distintos entre supervisores y retroalimentación que llega tarde. El resultado: calificaciones que dependen de quién evalúa, coaching genérico y poca evidencia para mejorar procesos.

## La solución

Un flujo de calidad en el que la IA hace el trabajo repetitivo y las personas conservan el juicio:

1. **La IA califica con evidencia.** Para cada criterio del scorecard elige un nivel (Cumple / Parcial / No cumple) y cita la frase de la conversación que lo justifica.
2. **El sistema calcula, no la IA.** El puntaje sale de los pesos del scorecard; cualquier error crítico deja la evaluación en 0.
3. **El supervisor decide.** Confirma o ajusta cada criterio; si cambia algo, justifica. Cada ajuste queda registrado.
4. **Se mide la calidad de la propia calificación:** concordancia IA–supervisor, validación contra un *set de oro* y detección de sesgos por evaluador.

## Funcionalidades

| Módulo | Qué hace |
|---|---|
| **1 · Evaluar** | Pega un chat o la transcripción de una llamada con la nota del CRM; anonimiza datos personales antes de enviarlos a la IA; recibe calificación por criterio, errores críticos, datos de la gestión y una retro lista para el asesor. Incluye un banco de 24 casos de práctica con la clave del supervisor oculta. |
| **2 · Lote de chats** | Sube un CSV con muchas conversaciones, las califica en serie y genera un resumen de patrones del lote. |
| **3 · Tablero** | KPIs con comparación contra el periodo anterior (día, semana, mes, trimestre, año o rango), tendencia, desempeño por criterio y por asesor, alertas, y una vista de **sesgo por evaluador**: compara cuánto sube o baja cada supervisor frente a la IA en las mismas conversaciones, por equipo y por persona. |
| **4 · Validación de la IA** | Corre la IA contra un set de oro calificado por supervisores y verifica umbrales antes de operar: ≥ 85 % de concordancia por criterio, 100 % de errores críticos detectados, ≤ 10 pts de diferencia de puntaje. |
| **5 · Calibración** | Sesiones a ciegas: varios evaluadores califican el mismo caso, se revela, se discuten solo las diferencias y el consenso se vuelve *caso de oro*. Los acuerdos alimentan el prompt de la IA. |
| **6 · Scorecards y prompt** | Muestra los scorecards (pesos y niveles), los errores críticos y el prompt completo que recibe la IA, para que el criterio sea transparente y auditable. |

## Capturas

| | |
|---|---|
| ![Evaluar](screenshots/01-evaluar.png) | ![Resultado](screenshots/02-resultado.png) |
| ![Validación](screenshots/05-validacion.png) | ![Calibración](screenshots/06-calibracion.png) |
| ![Sesgo por evaluador](screenshots/04b-sesgo.png) | ![Scorecards](screenshots/07-scorecards.png) |

## Cómo verla

**Demo en línea (GitHub Pages):** abre `index.html` desde la página del repositorio publicada, o descarga el repo y abre `index.html` en el navegador.

Fuera de Claude no hay IA disponible, así que la app arranca en **modo demo** (`demo.js`):

- La calificación de los casos incluidos se **simula con la clave del supervisor**, para poder recorrer el flujo completo. Por eso, en modo demo la validación siempre sale perfecta: el resultado real se ve al correrla con Claude.
- El tablero se llena con un historial ficticio (`demo-data.js`).
- Nada se guarda al cerrar la página.

**Con IA real:** la app está escrita para ejecutarse como artefacto de Claude, donde usa las capacidades de IA (`sample`), base de datos (`db`), descargas y usuario. Dentro de Claude, `demo.js` se desactiva solo.

## Estructura

```
index.html        App completa (HTML + CSS + JS en un solo archivo)
banco.js          Banco de 24 conversaciones ficticias con la clave del supervisor
demo.js           Modo demo para navegador sin Claude
demo-data.js      Historial ficticio para el tablero
prompts/          Prompts completos que recibe la IA (Collections y Customer Care)
docs/             Caso de estudio: framework de calidad y decisiones de diseño
screenshots/      Capturas de la app
```

## Decisiones de diseño

- **La IA elige niveles, no puntajes.** Reduce la variabilidad y hace que el puntaje sea reproducible.
- **Evidencia obligatoria.** Cada nivel lleva una cita textual; sin evidencia, se elige el nivel más bajo justificable.
- **Privacidad primero.** Los datos personales se enmascaran antes de enviar la conversación a la IA. El prototipo usa solo datos ficticios; con datos reales, la herramienta debe operar dentro de la cuenta y el entorno controlado de la organización.
- **Humano en el circuito.** La IA propone; el supervisor confirma, ajusta y justifica. Los ajustes se miden para detectar sesgo y recalibrar.
- **Validar antes de operar.** Umbrales explícitos contra un set de oro y revisión humana del 10 % en la operación.

Más detalle en [`docs/caso-de-estudio.md`](docs/caso-de-estudio.md).

## Autoría

Diseño del framework de calidad, scorecards, reglas de calificación y prototipo: **Viridiana Ramos**.
Desarrollado con apoyo de Claude (Anthropic).

Esta es una versión de portafolio de un caso de estudio realizado para un proceso de selección (QA Senior). La versión original se conserva por separado como evidencia; esta versión reemplaza la empresa, los proveedores, los productos, las reglas y las cifras por equivalentes ficticios.

© 2026 Viridiana Ramos. Todos los derechos reservados.
