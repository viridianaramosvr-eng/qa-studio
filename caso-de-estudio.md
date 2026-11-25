# Caso de estudio · Framework de calidad para un centro de contacto con IA

> Empresa, áreas, cifras y reglas de negocio son ilustrativas. El objetivo es mostrar el método, no los datos de una organización.

## 1. Contexto

Una fintech (ficticia) atiende y cobra a sus clientes por llamada y WhatsApp. El centro de contacto no tiene scorecards formales: la calidad se revisa de forma esporádica, cada supervisor califica con su propio criterio y la retroalimentación llega tarde. Además, la cadena de atención involucra varias áreas (ventas, riesgo, onboarding, atención/cobranza y legal), y los errores de un área aparecen como problemas en la siguiente.

**Reto:** diseñar un modelo de calidad que sea justo, medible y escalable, y probar con un prototipo que la IA puede hacer la primera calificación sin quitarle el juicio al supervisor.

## 2. Diagnóstico

- **Por área:** sin instrumentos comunes, sin muestra definida, sin calibración.
- **Entre áreas:** los errores se arrastran por la cadena (un expediente incompleto en ventas se convierte en un problema de cobranza meses después).
- **Consecuencia:** la calidad depende de quién evalúa, el coaching es genérico y no hay evidencia para separar problemas de persona de problemas de proceso.

## 3. Modelo: cuatro pilares sobre una base de cumplimiento

| Pilar | Qué resuelve |
|---|---|
| **1 · Gobierno y calibración** | Quién decide los criterios, cómo se calibran los evaluadores y cómo se disputan las calificaciones. |
| **2 · Instrumentos** | Scorecards por área con pesos, niveles descritos y errores críticos. |
| **3 · Cobertura y medición** | Cuántas evaluaciones, a quién, con qué horas; indicadores y tablero. |
| **4 · Ciclo de mejora** | Coaching con un solo criterio a trabajar, seguimiento y detección de problemas de proceso. |

**Base:** regulación de cobranza y de protección al consumidor, protección de datos personales, prevención de lavado de dinero y una fuente única de datos.

## 4. Scorecards

Cada scorecard tiene 5 bloques que suman 100. Cada bloque se califica en tres niveles: **Cumple 100 % · Parcial 50 % · No cumple 0 %**.

**Collections (gestión de cobro):** verificación 10 · situación de mora 20 · cobro y regla 25 · promesa y solución 25 · trato y registro 20.

**Customer Care (atención):** verificación 10 · entendimiento 25 · resolución 30 · trato 25 · registro y cierre 10.

**Errores críticos** (cualquiera deja la evaluación en 0): hablar de la deuda sin validar al titular o con terceros, contactar fuera de horario, amenazar o fingir ser autoridad, registrar una promesa que no existió, prometer un producto sin aprobación, dar información falsa, maltratar al cliente, cerrar un ticket sin resolver.

Las áreas restantes (ventas, riesgo, onboarding, legal) siguen la misma estructura: un esqueleto de scorecard por área con criterios ligados a su etapa de la cadena.

## 5. Calificación justa

- **4 evaluaciones por persona al mes:** 2 al azar y 2 por riesgo (alertas de la IA, quejas, montos altos).
- **La IA elige niveles con evidencia; el sistema calcula el puntaje.**
- **El supervisor confirma o ajusta** y justifica cada cambio.
- **Control de sesgo:** QA califica a ciegas una muestra de lo que calificó cada supervisor. Si el supervisor sube más de 10 puntos o retira un error crítico, QA recibe una alerta.
- **Sesgo por evaluador en el tablero:** se compara el ajuste promedio de cada supervisor frente a la IA en las mismas conversaciones. Como la referencia es la misma conversación, se controla la dificultad del caso; una diferencia de 5 puntos o más entre equipos o personas se marca como señal.
- **Disputa:** el asesor puede disputar una evaluación; QA la revisa en 48 h.

## 6. Validación de la IA antes de operar

La IA califica un **set de oro** (casos que los supervisores calificaron por consenso). Umbrales para operar:

| Indicador | Umbral |
|---|---|
| Concordancia exacta por criterio | ≥ 85 % |
| Errores críticos detectados | 100 % |
| Diferencia promedio de puntaje | ≤ 10 pts |
| Revisión humana en operación | 10 % semanal |
| Recalibración | mensual, con casos nuevos |

## 7. Calibración continua

1. Cada evaluador califica el mismo caso **a ciegas**.
2. Se revelan las calificaciones; solo se discuten los criterios en desacuerdo.
3. El consenso se guarda como **caso de oro** y entra al set de validación.
4. Los acuerdos (“en casos así, el nivel es X porque…”) se agregan al prompt de la IA.

Meta: diferencia entre evaluadores ≤ 10 puntos.

## 8. Cobertura: ¿alcanzan las horas?

Método: **horas requeridas** = evaluaciones por área × minutos por evaluación + revisión de alertas + calibración; **horas disponibles** = horas de QA + horas de supervisores dedicadas a calidad. Si las disponibles superan las requeridas con holgura, el modelo es sostenible sin contratar; la IA reduce el tiempo por evaluación porque el evaluador revisa en vez de escuchar desde cero.

## 9. Ciclo de mejora

- **Retro con un solo criterio:** el de mayor peso que no se cumplió.
- **El coaching funcionó** si ese criterio pasa a Cumple en 2 de las 3 evaluaciones siguientes.
- **Proceso, no persona:** si 30 % o más del equipo falla el mismo criterio, se revisa el proceso o el guion, no a las personas.

## 10. Ruta de implementación

- **Días 1–30:** scorecards acordados, calibración inicial, set de oro, validación de la IA, piloto en atención/cobranza.
- **Días 31–60:** operación con revisión humana del 10 %, tablero semanal, coaching con seguimiento.
- **Días 61–90:** extensión al resto de las áreas, integración con el CRM y la telefonía para que las conversaciones entren solas.

## 11. Privacidad y uso responsable de IA

- El prototipo usa **solo datos ficticios**.
- Los datos personales se **enmascaran** antes de enviar una conversación a la IA.
- Con datos reales, la herramienta debe operar **dentro de la cuenta y el entorno controlado de la organización**, nunca en cuentas personales ni en herramientas externas sin control.
- La IA no decide sola: cada calificación tiene un responsable humano.

---

*Autora: Viridiana Ramos.*
