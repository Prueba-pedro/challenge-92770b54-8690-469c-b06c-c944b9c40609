# Desarrollo de API REST con Express y TypeScript

Debes construir una API REST para gestionar cuentas de usuario en un sistema de banca digital. La API debe soportar la creación, lectura, actualización y eliminación de cuentas. Los actores involucrados son el 'originador de créditos', el'motor antifraude' y el 'core bancario'. La API debe manejar un volumen de 1 500 solicitudes por segundo en hora pico y garantizar la idempotencia del registro de la solicitud por número de operación y canal. En caso de timeout del buró mayor a 2 segundos, la API debe retornar un error específico.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | TypeScript Express |
| **Nivel** | junior-l1 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Obtener el proyecto base funcional enviando el Código Base a un asistente de IA, que lo analizará, corregirá errores y generará un ZIP listo para usar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Asegúrate de tener instalado para ejecutar el proyecto: Un IDE o editor de código.
- Copia todo el contenido del campo **Código Base** de este reto — incluyendo el texto de instrucciones que aparece al inicio.
- Abre un asistente de IA (Claude en claude.ai, ChatGPT o Gemini — se recomienda Claude), pega el contenido copiado en el chat y envíalo.
- El asistente analizará los archivos, corregirá errores y generará un archivo ZIP descargable. Descárgalo y extráelo en la carpeta donde quieras trabajar.
- Verifica que el proyecto arranca sin errores.

**Entregable:** El proyecto compila/arranca sin errores.

<details>
<summary>Pistas de conocimiento</summary>

- Copia el Código Base completo incluyendo el texto de instrucciones al inicio — esas instrucciones le indican al asistente exactamente qué hacer con los archivos.
- Si el asistente no genera el ZIP automáticamente al terminar el análisis, escríbele: "genera el ZIP ahora".
- Si el proyecto tiene errores al arrancar, comparte el mensaje de error con el mismo asistente para que lo corrija.

</details>

### Fase 1: Configuración del entorno y creación de endpoints básicos

**Objetivo:** Configurar el entorno de desarrollo y crear los endpoints básicos para la gestión de cuentas de usuario.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el proyecto con Express y TypeScript.
- Crea los endpoints para la creación y lectura de cuentas de usuario.
- Implementa la idempotencia del registro de la solicitud por número de operación y canal.

**Entregable:** Proyecto configurado con Express y TypeScript, endpoints básicos para creación y lectura de cuentas.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que la idempotencia se logra asegurando que dos invocaciones con la misma clave produzcan un solo registro y devuelvan la misma respuesta.
- Considera cómo manejar el timeout del buró en la implementación de los endpoints.

</details>

### Fase 2: Implementación de validaciones y manejo de errores

**Objetivo:** Implementar validaciones y manejo de errores para los endpoints de creación y lectura de cuentas de usuario.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agrega validaciones para asegurar que los datos de la cuenta sean válidos antes de su creación.
- Implementa el manejo de errores para los casos en los que los datos no sean válidos o ocurra un timeout del buró.

**Entregable:** Endpoints de creación y lectura de cuentas con validaciones y manejo de errores implementados.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que las validaciones deben asegurar que los datos de la cuenta cumplan con los requisitos del dominio.
- Considera cómo comunicar los errores al usuario de manera clara y concisa.

</details>

### Fase 3: Actualización y eliminación de cuentas

**Objetivo:** Implementar los endpoints para la actualización y eliminación de cuentas de usuario.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crea los endpoints para la actualización y eliminación de cuentas de usuario.
- Asegura que los endpoints manejen correctamente los casos de error y validación.

**Entregable:** Endpoints para actualización y eliminación de cuentas implementados y funcionando correctamente.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que los endpoints de actualización y eliminación deben manejar correctamente los casos de error y validación.
- Considera cómo asegurar la consistencia de los datos al actualizar o eliminar una cuenta.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es una API REST y cuáles son sus características principales?
- **paraQueSirve**: ¿Para qué sirve la idempotencia en el contexto de la gestión de cuentas de usuario?
- **comoSeUsa**: ¿Cómo se usa TypeScript para tipar los endpoints de la API?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al implementar una API REST con Express y TypeScript?
- **queDecisionesImplica**: ¿Qué decisiones implica el manejo de errores en una API REST?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo con Express y TypeScript.
- Implementación de endpoints básicos para la gestión de cuentas de usuario.
- Implementación de validaciones y manejo de errores para los endpoints de creación y lectura de cuentas.
- Implementación de endpoints para la actualización y eliminación de cuentas de usuario.
- Aseguramiento de la idempotencia del registro de la solicitud por número de operación y canal.
- Manejo correcto del timeout del buró en la implementación de los endpoints.

---

*Reto generado automaticamente por Challenge Generator - Pragma*
