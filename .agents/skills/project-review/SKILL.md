# Skill: project-review

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Skill:** Revisión de cambios del repositorio antes de su entrega
> **Ubicación:** `.agents/skills/project-review/SKILL.md`
> **Última actualización:** 2026-12-15
> **Documentos de referencia:** `AGENTS.md` (sección 9), `.agents/rules/healthcore-agent-rule.md` (R9)

---

## 1. Objetivo

El objetivo único de esta Skill es **revisar todos los cambios realizados en el repositorio antes de su entrega (commit)**, verificando que cumplen con las reglas definidas en `AGENTS.md`, la regla de trabajo (`healthcore-agent-rule.md`) y el contexto real de HealthCore. Esta Skill implementa y automatiza el procedimiento pre-commit definido en la sección 9 de `AGENTS.md`.

No genera código, no modifica archivos de producto y no realiza commits automáticos. Su único propósito es la **verificación y validación** de cambios.

---

## 2. Inputs

Para realizar la revisión, la Skill necesita la siguiente información y archivos:

### 2.1. Información del cambio

| Input                                                   | Descripción                                                   | Cómo obtenerlo                                          |
| :------------------------------------------------------ | :------------------------------------------------------------ | :------------------------------------------------------ |
| **Lista de archivos modificados, creados y eliminados** | Estado actual del working tree respecto al último commit.     | `git status --short`                                    |
| **Diff de cada archivo modificado**                     | Cambios concretos (líneas añadidas, eliminadas, modificadas). | `git diff` o `git diff --cached` si hay staged changes. |
| **Archivos nuevos no trackeados**                       | Contenido completo de archivos nuevos (no hay diff previo).   | `git status --porcelain` + lectura de archivos `??`.    |

### 2.2. Documentación de referencia (lectura obligatoria)

La Skill debe leer estos documentos antes de comenzar la revisión, en este orden:

1. **`BRIEFING.md`** — Fuente única de verdad del proyecto. Para verificar que los cambios están alineados con el contexto de HealthCore.
2. **`memory-bank/projectbrief.md`** — Project Brief. Para verificar coherencia con la identidad, problemas, objetivos y casos de uso de HealthCore.
3. **`memory-bank/techContext.md`** — Contexto tecnológico. Para verificar que no se usan tecnologías no confirmadas y se respeta la estructura del monorepo.
4. **`memory-bank/progress.md`** — Seguimiento del progreso. Para conocer el estado actual del proyecto y las tareas pendientes.
5. **`AGENTS.md`** — Manual general de agentes. Para seguir el procedimiento pre-commit (sección 9) y verificar reglas de protección (sección 4).
6. **`.agents/rules/healthcore-agent-rule.md`** — Regla de trabajo. Para verificar el cumplimiento de las 10 reglas de conducta (R1-R10).

### 2.3. Herramientas de verificación disponibles

| Herramienta               | Propósito                                                           | Cómo ejecutarla                                                                                     |
| :------------------------ | :------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------- |
| **TypeScript type-check** | Verificar tipos en `packages/shared/` si hay cambios en TypeScript. | `cd packages/shared && npx tsc --noEmit` (si existe script en `package.json`).                      |
| **Syntax check Python**   | Verificar sintaxis de archivos Python creados o modificados.        | `python3 -m py_compile <archivo>` o `python3 -c "import ast; ast.parse(open('<archivo>').read())"`. |
| **Git diff review**       | Inspeccionar cambios línea por línea.                               | `git diff` / `git diff --cached`.                                                                   |

> **Nota:** No se deben inventar herramientas de prueba que no existan. Si no hay pruebas configuradas, se omite este paso y se registra como deuda técnica.

---

## 3. Procedimiento

La Skill debe ejecutar los siguientes pasos **en orden**. Este procedimiento corresponde al definido en la sección 9 de `AGENTS.md` y la regla R9 de `healthcore-agent-rule.md`.

### Paso 1: Recopilar información de los cambios

1. Ejecutar `git status --short` para obtener el listado completo de archivos modificados (M), creados (??), eliminados (D) y renombrados (R).
2. Ejecutar `git diff` para obtener el diff de archivos modificados no staged.
3. Si hay cambios staged, ejecutar `git diff --cached`.
4. Leer el contenido completo de los archivos nuevos (no trackeados) para su revisión.

### Paso 2: Verificar contra archivos protegidos

1. Tomar la lista de archivos protegidos de la sección 4.1 de `AGENTS.md` (o la sección "Archivos protegidos" de `healthcore-agent-rule.md`).
2. Verificar que **ningún archivo protegido** aparece en la lista de modificados (M) o eliminados (D).
3. Si algún archivo protegido ha sido modificado, **detener la revisión** y reportar la infracción inmediatamente.

### Paso 3: Verificar contra estructuras paralelas prohibidas

1. Revisar la lista de archivos y carpetas creados.
2. Verificar que ninguna ruta nueva viola las prohibiciones de la sección 7 de `AGENTS.md` (o R4 de `healthcore-agent-rule.md`):
   - No hay API fuera de `services/`.
   - No hay frontend fuera de `uis/website` o `uis/backoffice`.
   - No hay agente fuera de `agents/`.
   - No hay `src/` o `app/` en la raíz.
   - No hay `docker-compose.yml` fuera de `infra/`.
   - No hay tipos duplicados (deben estar en `packages/shared/types/`).
3. Si se detecta alguna estructura paralela, **detener la revisión** y reportar la infracción.

### Paso 4: Verificar contra el contexto de HealthCore (BRIEFING.md)

1. Revisar el contenido de los cambios (diffs y archivos nuevos).
2. Verificar que **no contienen información inventada**: datos, cifras, nombres, tecnologías, requisitos ni objetivos que no estén documentados en `BRIEFING.md` o en los archivos del banco de memoria.
3. Verificar que las tecnologías mencionadas en los cambios son solo las **confirmadas** (según R3 de `healthcore-agent-rule.md`). Cualquier tecnología no confirmada debe estar marcada como **pendiente de definir**.
4. Verificar que los cambios están alineados con el contexto real de HealthCore (departamentos, entidades, casos de uso, normativas, indicadores).

### Paso 5: Revisar seguridad y normativa

1. Verificar que los cambios **no contienen**:
   - Credenciales, tokens, contraseñas o secretos hardcodeados.
   - Datos de pacientes reales o información de salud (PHI) en ejemplos, tests o documentación.
   - Comentarios con información sensible.
   - URLs de servicios internos o de producción.
   - Archivos de configuración con secretos.
2. Verificar que los cambios respetan las restricciones normativas:
   - **HIPAA** (EE. UU.: Texas, Florida, Georgia): No incluir PHI real. Cifrado, control de acceso y auditoría.
   - **RGPD** (Reino Unido: Londres, Manchester): Consentimiento explícito, derecho al olvido, portabilidad.
3. Verificar que no se introducen vulnerabilidades conocidas (inyección SQL, XSS, exposición de datos).

### Paso 6: Ejecutar comprobaciones técnicas disponibles

1. Si hay cambios en archivos TypeScript dentro de `packages/shared/`, ejecutar el type-check si está configurado.
2. Si hay archivos Python nuevos o modificados, verificar su sintaxis con `python3 -m py_compile`.
3. **No inventar comandos de prueba que no existan.** Si no hay herramientas configuradas, registrar esta carencia como deuda técnica.
4. Documentar los resultados de cada comprobación ejecutada.

### Paso 7: Verificar estado del banco de memoria

1. Comprobar si los cambios requieren actualización del banco de memoria según la tabla de eventos de la sección 8.1 de `AGENTS.md` (o R8 de `healthcore-agent-rule.md`).
2. Si se requiere actualización y no se ha realizado, **marcar como pendiente** en el informe.
3. Verificar que el banco de memoria existente está sincronizado con `BRIEFING.md`.

### Paso 8: Generar informe y solicitar autorización

1. Elaborar un informe estructurado con todos los hallazgos (ver sección 5. Resultado esperado).
2. **No realizar el commit.** Esperar autorización explícita del usuario.
3. Si todos los criterios de aceptación se cumplen, indicar que los cambios están listos para commit sujeto a autorización.
4. Si hay incumplimientos, detallar cada uno y bloquear el commit hasta que se resuelvan.

---

## 4. Criterios de Aceptación

La revisión se considera **correcta y completa** solo si se cumplen **todos** los siguientes criterios:

| ID   | Criterio                                                      | Cómo verificarlo                                                                                                                                                | Documento de referencia                           |
| :--- | :------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------ |
| CA1  | **No se han modificado archivos protegidos.**                 | `git status` no muestra M (modified) ni D (deleted) en ningún archivo de la lista protegida.                                                                    | AGENTS.md §4.1, healthcore-agent-rule.md §Scope.3 |
| CA2  | **No se han creado estructuras paralelas prohibidas.**        | Ninguna ruta nueva coincide con las prohibiciones de la sección 7 de AGENTS.md.                                                                                 | AGENTS.md §7, healthcore-agent-rule.md R4         |
| CA3  | **No se ha inventado información.**                           | Todos los datos, cifras, nombres y tecnologías en los cambios están respaldados por BRIEFING.md o el banco de memoria.                                          | AGENTS.md §3.2, healthcore-agent-rule.md R2       |
| CA4  | **Las tecnologías están correctamente categorizadas.**        | Las tecnologías confirmadas son solo las verificables en archivos reales. Las no confirmadas están marcadas como pendientes.                                    | AGENTS.md §3.3, healthcore-agent-rule.md R3       |
| CA5  | **No hay secretos, PHI ni datos sensibles.**                  | No hay credenciales, tokens, contraseñas, datos de pacientes reales ni URLs internas en los cambios.                                                            | AGENTS.md §9 Paso 3, healthcore-agent-rule.md R10 |
| CA6  | **No hay vulnerabilidades de seguridad evidentes.**           | No se introducen inyecciones SQL, XSS, exposición de datos, ni patrones inseguros.                                                                              | AGENTS.md §9 Paso 3                               |
| CA7  | **Los cambios están alineados con BRIEFING.md.**              | El contenido de los cambios es coherente con el contexto de HealthCore (departamentos, entidades, casos de uso, normativas, indicadores).                       | AGENTS.md §3.1, healthcore-agent-rule.md R1       |
| CA8  | **El banco de memoria está actualizado (si aplica).**         | Si los cambios lo requieren, el banco de memoria refleja el nuevo estado. Si no se requieren cambios, se confirma que está sincronizado con BRIEFING.md.        | AGENTS.md §8, healthcore-agent-rule.md R8         |
| CA9  | **Se han ejecutado las comprobaciones técnicas disponibles.** | Se ejecutaron type-check (si aplica) y/o syntax check de Python (si aplica). Si no hay herramientas, se documentó como deuda técnica.                           | AGENTS.md §9 Paso 2                               |
| CA10 | **Se ha presentado un informe estructurado.**                 | El informe incluye: archivos modificados, archivos creados, resumen de cambios, pruebas realizadas, seguridad revisada, documentación actualizada y pendientes. | AGENTS.md §9 Paso 5, healthcore-agent-rule.md R9  |
| CA11 | **No se ha realizado el commit.**                             | No se ejecutó `git commit`. Se solicitó autorización explícita al usuario.                                                                                      | AGENTS.md §9 Paso 5, §10                          |
| CA12 | **No se ha creado código de producto no autorizado.**         | Los cambios se limitan a documentación, reglas, configuración o skills. No hay APIs, frontends ni agentes funcionales.                                          | healthcore-agent-rule.md R5                       |

> **Nota:** Si algún criterio no se cumple, la revisión se considera **fallida** y debe detallarse el incumplimiento para que el usuario decida cómo proceder.

---

## 5. Resultado Esperado

Al finalizar la revisión, la Skill debe presentar un informe estructurado con el siguiente contenido:

### 5.1. Encabezado

```
Revisión de Cambios — Project Review Skill
Skill: project-review
Fecha: YYYY-MM-DD HH:MM
Revisión realizada por: [nombre del agente]
Estado: ✅ APROBADA | ❌ RECHAZADA | ⚠️ REQUIERE REVISIÓN
```

### 5.2. Resumen de cambios

| Tipo       | Archivo | Ruta                    | Acción              |
| :--------- | :------ | :---------------------- | :------------------ |
| Modificado | —       | `ruta/al/archivo`       | Edición de X líneas |
| Creado     | —       | `ruta/al/archivo/nuevo` | Archivo nuevo       |
| Eliminado  | —       | `ruta/al/archivo`       | Archivo eliminado   |

### 5.3. Resultado de comprobaciones

| Criterio                         | Resultado          | Observaciones      |
| :------------------------------- | :----------------- | :----------------- |
| Archivos protegidos              | ✅ / ❌            | Detalle si aplica  |
| Estructuras paralelas            | ✅ / ❌            | Detalle si aplica  |
| Información inventada            | ✅ / ❌            | Detalle si aplica  |
| Tecnologías correctas            | ✅ / ❌            | Detalle si aplica  |
| Secretos / PHI                   | ✅ / ❌            | Detalle si aplica  |
| Vulnerabilidades                 | ✅ / ❌            | Detalle si aplica  |
| Alineación con BRIEFING.md       | ✅ / ❌            | Detalle si aplica  |
| Banco de memoria actualizado     | ✅ / ❌ / ⏳ N/A   | Detalle si aplica  |
| Pruebas técnicas ejecutadas      | ✅ / ❌ / ⏳ N/A   | Detalle resultados |
| Informe presentado               | ✅                 | —                  |
| Commit realizado                 | ❌ (no autorizado) | —                  |
| Código de producto no autorizado | ✅ / ❌            | Detalle si aplica  |

### 5.4. Detalle de incumplimientos (si los hay)

Para cada criterio no cumplido:

- **Criterio:** CA-X — Nombre del criterio
- **Archivo(s) afectado(s):** ruta(s)
- **Descripción del problema:** qué se ha detectado
- **Acción requerida:** qué debe hacer el usuario o el agente para resolverlo

### 5.5. Pendientes y deuda técnica

- Lista de tareas pendientes identificadas durante la revisión (ej: pruebas no ejecutadas por falta de configuración, documentación pendiente de actualizar, etc.).

### 5.6. Veredicto final

- **✅ APROBADA:** Todos los criterios de aceptación se cumplen. Los cambios están listos para commit, pendiente de autorización del usuario.
- **❌ RECHAZADA:** Uno o más criterios críticos no se cumplen. El commit no debe realizarse hasta que se resuelvan.
- **⚠️ REQUIERE REVISIÓN:** Hay incumplimientos menores o advertencias. El usuario debe decidir si proceder o corregir.

### 5.7. Solicitud de autorización

El informe debe finalizar con una solicitud explícita de autorización:

> **Acción requerida:** ¿Autoriza el usuario la realización del commit con los cambios revisados?
>
> - Si la respuesta es afirmativa, proceder según la sección 10 de `AGENTS.md`.
> - Si la respuesta es negativa, corregir los incumplimientos señalados y volver a ejecutar esta Skill.

---

## 6. Notas adicionales

- Esta Skill no modifica ningún archivo del repositorio. Es una herramienta de **solo lectura y verificación**.
- Esta Skill no ejecuta `git add`, `git commit` ni `git push`. El commit solo debe realizarse tras autorización explícita del usuario.
- Si durante la revisión se detecta que falta documentación de referencia (ej: un archivo de `memory-bank/` no está actualizado), se debe registrar como pendiente pero **no modificar el archivo** sin autorización.
- Esta Skill sigue las reglas R5 (Sin código de producto no autorizado), R6 (Idioma de los artefactos) y R9 (Procedimiento pre-commit obligatorio) de `healthcore-agent-rule.md`.
