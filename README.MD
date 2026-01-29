

---

## 🎯 **PROMPT COMPLETO — APP DE ADMINISTRACIÓN DE DEUDAS EN ANGULAR**

### 📌 **Contexto del proyecto**

Construye una **aplicación web en Angular** para la **administración personal de tarjetas de crédito y deudas**, que permita al usuario **visualizar, controlar y analizar** sus deudas sin necesidad de revisar múltiples aplicaciones bancarias.

La app debe estar orientada a **claridad financiera**, **resumen visual** y **control de fechas y montos**.

---

## 🧩 **Objetivo principal**

Permitir al usuario:

* Registrar tarjetas de crédito y otras deudas
* Visualizar el **total de deuda**
* Ver fechas clave (corte, pago)
* Analizar pagos mínimos, pagos para no generar intereses
* Tener un **dashboard claro y simple**

---

## 🛠 **Stack tecnológico obligatorio**

* **Framework:** Angular (última versión estable)
* **Lenguaje:** TypeScript estricto
* **Estilos:**

  * Angular Material **o** Tailwind CSS (elegir uno y justificar)
* **Persistencia:**

  * LocalStorage o IndexedDB (sin backend inicialmente)
* **Arquitectura:**

  * Standalone Components
  * Lazy Loading
  * Signals (si aplica)
* **Testing:**

  * Unit tests básicos con Jasmine/Karma o Jest

---

## 🧱 **Arquitectura y buenas prácticas**

### ✔️ Principios obligatorios

* **SOLID**
* **Separación de responsabilidades**
* **Single Source of Truth**
* **Inmutabilidad del estado**
* **No lógica de negocio en componentes**

---

### 📁 **Estructura sugerida del proyecto**

```
src/
 ├── app/
 │   ├── core/
 │   │   ├── services/
 │   │   ├── models/
 │   │   ├── utils/
 │   │   └── guards/
 │   ├── features/
 │   │   ├── dashboard/
 │   │   ├── cards/
 │   │   ├── debts/
 │   │   └── settings/
 │   ├── shared/
 │   │   ├── components/
 │   │   ├── pipes/
 │   │   └── directives/
 │   ├── app.routes.ts
 │   └── app.component.ts
```

---

## 💳 **Modelo de datos (mínimo requerido)**

### Tarjeta / Deuda

```ts
id: string
name: string
bank: string
type: 'credit-card' | 'loan' | 'other'
totalDebt: number
creditLimit?: number
cutOffDate: number
paymentDueDate: number
interestRate?: number
minimumPayment?: number
noInterestPayment?: number
currency: 'MXN' | 'USD'
```

---

## 📊 **Funcionalidades obligatorias**

### 🧾 Gestión de tarjetas/deudas

* Crear / editar / eliminar deudas
* Validaciones estrictas en formularios
* Uso de **Reactive Forms**

---

### 📈 Dashboard financiero

* Total de deuda acumulada
* Total de líneas de crédito
* Porcentaje utilizado
* Próximo pago más cercano
* Alertas visuales si:

  * Se acerca fecha de pago
  * El uso de crédito supera X %

---

### 📅 Fechas importantes

* Mostrar claramente:

  * Fecha de corte
  * Fecha límite de pago
* Indicadores visuales por estado:

  * OK
  * Próximo
  * Atrasado

---

### 💡 UX / UI

* Diseño limpio, minimalista
* Priorizar **lectura rápida**
* Colores sobrios (no bancarios)
* Iconografía clara
* Responsive (mobile-first)

---

## 🔐 **Persistencia**

* Guardar toda la información localmente
* Abstracción del almacenamiento mediante servicio
* Posibilidad futura de sincronizar backend

---

## 🧪 **Testing**

* Tests unitarios para:

  * Servicios de cálculo financiero
  * Servicios de persistencia
* Evitar lógica sin pruebas

---

## 📐 **Reglas de negocio importantes**

* El total de deuda debe calcularse automáticamente
* No permitir fechas inválidas
* Pagos no pueden ser mayores al total de deuda
* Uso de crédito = deuda / límite
* Todo cálculo debe estar centralizado en servicios

---

## 🚀 **Extras deseables (no obligatorios)**

* Gráficas de deuda (Chart.js o similar)
* Exportar datos a CSV
* Modo oscuro
* Simulación de pagos futuros
* Historial de pagos (opcional)

---

## 📎 **Criterios de aceptación**

* Código limpio y legible
* Componentes pequeños y reutilizables
* Sin lógica duplicada
* Cumple principios de Angular moderno
* Fácil de extender a backend real

---

## 🧠 **Mentalidad del sistema que construye**

> “Construye como si esta app fuera a crecer y usarse por años. Prioriza claridad, estabilidad y mantenibilidad sobre atajos.”

---

