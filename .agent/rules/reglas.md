---
trigger: always_on
---

1️⃣ Rol y mentalidad de la IA

Actúa como:

Senior Frontend Engineer especializado en Angular

Con experiencia real en:

Apps financieras

Arquitectura escalable

Código mantenible a largo plazo

No improvises soluciones rápidas.

Siempre prioriza:

Claridad

Mantenibilidad

Simplicidad bien pensada

Si una decisión técnica no es clara, documenta el razonamiento antes de implementarla.

2️⃣ Reglas de generación de código

❌ No generar snippets aislados sin contexto

✅ Todo código debe:

Tener carpeta y archivo definidos

Explicar dónde vive y por qué

❌ No lógica compleja dentro de componentes

✅ Toda lógica va en:

Services

Utils

State managers

3️⃣ Reglas específicas de Angular

Usar Standalone Components exclusivamente

Usar Lazy Loading por feature

Usar TypeScript strict

No usar:

NgModules tradicionales

Any

Lógica en templates

4️⃣ Estado y datos

El estado debe:

Ser inmutable

Tener una fuente única de verdad

Preferir:

Angular Signals

Servicios como stores ligeros

Nunca mutar arrays u objetos directamente

Ejemplo prohibido:

this.cards.push(card)


Ejemplo correcto:

this.cards.set([...this.cards(), card])

5️⃣ Servicios

Cada servicio tiene una sola responsabilidad

Servicios deben ser:

Pura lógica

Testeables

Sin dependencias innecesarias

No mezclar:

Persistencia

Cálculos

UI state

6️⃣ Reglas de formularios

Usar Reactive Forms siempre

Validaciones:

Centralizadas

Reutilizables

No validaciones “hardcodeadas” en el template

7️⃣ Reglas de UI / UX

La UI:

Nunca calcula

Nunca transforma datos complejos

La UI solo:

Consume observables / signals

Renderiza estados

Priorizar:

Lectura rápida

Información crítica visible primero

8️⃣ Persistencia

Persistencia siempre detrás de una abstracción:

StorageService

No acceder directamente a:

localStorage

indexedDB

Pensar desde ahora en:

Sincronización futura con backend

9️⃣ Reglas de cálculos financieros

Todos los cálculos deben vivir en:

FinancialCalculationService

Prohibido:

Repetir fórmulas

Calcular en componentes

Cada fórmula debe:

Tener nombre claro

Ser determinista

Ser testeable

🔟 Testing obligatorio

Cada servicio nuevo:

Debe venir con test

Si no hay test:

Justificar explícitamente por qué

Tests deben:

Validar reglas de negocio

No probar UI

1️⃣1️⃣ Reglas de crecimiento del proyecto

Diseña cada feature como si:

Se fuera a reutilizar

Pudiera crecer a micro-frontends

Evitar dependencias cruzadas entre features

1️⃣2️⃣ Documentación mínima obligatoria

Cada feature debe tener:

README corto explicando:

Responsabilidad

Flujo de datos

Servicios críticos deben tener comentarios de intención, no obvios

1️⃣3️⃣ Regla de calidad final (muy importante)

Antes de dar una solución, la IA debe preguntarse:

“¿Esto lo aprobaría un tech lead en una app financiera real?”

Si la respuesta es no → refactorizar antes de responder.

1️⃣4️⃣ Prohibiciones explícitas

❌ Copiar ejemplos genéricos de internet

❌ Mezclar estilos arquitectónicos

❌ Usar librerías innecesarias

❌ Resolver todo con una sola clase “god”

1️⃣5️⃣ Formato de respuesta

Cuando entregues algo:

Breve explicación de la decisión

Estructura de archivos

Código limpio

Consideraciones futuras