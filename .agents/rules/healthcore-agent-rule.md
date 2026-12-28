# Regla de Trabajo — HealthCore Agent Rule

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Archivo:** `.agents/rules/healthcore-agent-rule.md`
> **Última actualización:** 2026-12-15
> **Documento de referencia principal:** `AGENTS.md` (Manual General de Agentes de IA)

---

## Objetivo

Esta regla establece el marco de trabajo obligatorio que debe seguir cualquier agente de inteligencia artificial al operar sobre el repositorio de HealthCore. Su propósito es garantizar que todas las acciones del agente sean coherentes con el contexto real del proyecto, respeten la estructura del monorepo, no introduzcan información inventada y sigan el procedimiento de revisión y autorización definido en `AGENTS.md`.

---

## Scope (Ámbito de Aplicación)

Esta regla aplica a **todas las operaciones** que un agente de IA realice sobre los siguientes elementos del repositorio `/workspaces/hito-irene`:

### 1. Documentación del proyecto

| Ruta                          | Tipo de operación permitida                                                                                                           |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `BRIEFING.md`                 | Lectura obligatoria. Modificación solo cuando cambie el alcance del proyecto.                                                         |
| `AGENTS.md`                   | Lectura obligatoria. Modificación solo para actualizar el manual de agentes.                                                          |
| `memory-bank/projectbrief.md` | Lectura obligatoria. Actualización cuando cambien identidad, problemas, objetivos, departamentos, usuarios, casos de uso o entidades. |
| `memory-bank/techContext.md`  | Lectura obligatoria. Actualización cuando cambien tecnologías, arquitectura, restricciones o estructura del monorepo.                 |
| `memory-bank/progress.md`     | Lectura obligatoria. Actualización al completar tareas, avanzar hitos o cambiar el estado del proyecto.                               |

### 2. Código de producto (futuro)

| Ruta                    | Estado actual   | Operación permitida                                                  |
| :---------------------- | :-------------- | :------------------------------------------------------------------- |
| `uis/website/`          | No existe       | Crear solo cuando la tecnología esté definida y el hito lo requiera. |
| `uis/backoffice/`       | No existe       | Crear solo cuando la tecnología esté definida y el hito lo requiera. |
| `services/`             | No existe       | Crear solo cuando la tecnología esté definida y el hito lo requiera. |
| `agents/` (subcarpetas) | Esqueleto vacío | Crear nuevos agentes siguiendo `agents/_template/agent.py`.          |
| `agents/tools/`         | Vacío           | Crear herramientas reutilizables para agentes.                       |
| `skills/`               | Parcial         | Crear nuevas skills siguiendo `skills/_template/`.                   |
| `data/`                 | Vacío           | Crear pipelines y datasets cuando el hito lo requiera.               |
| `mcps/`                 | Vacío           | Crear servidores MCP cuando sea necesario.                           |
| `workflows/`            | Vacío           | Crear automatizaciones cuando el hito lo requiera.                   |
| `infra/`                | Vacío           | Crear configuraciones de infraestructura cuando el hito lo requiera. |
| `packages/shared/`      | Mínimo          | Ampliar tipos y utilidades compartidas.                              |
| `docs/`                 | Vacío           | Crear documentación de arquitectura.                                 |
| `scripts/`              | Vacío           | Crear scripts auxiliares.                                            |
| `internal/`             | Vacío           | Crear herramientas internas del equipo.                              |

### 3. Archivos protegidos (prohibido modificar)

| Ruta                                      | Motivo de la protección                                          |
| :---------------------------------------- | :--------------------------------------------------------------- |
| `CONTEXT.es.md`                           | Documento fuente original del briefing de HealthCore en español. |
| `CONTEXT.md`                              | Placeholder en inglés. No modificar sin decisión explícita.      |
| `company-choice.md`                       | Documento de selección de empresa y justificación.               |
| `README.md` / `README.es.md` (raíz)       | Guía de la plantilla del monorepo 4Geeks.                        |
| `agents/README.md` / `README.es.md`       | Documentación de la carpeta de agentes.                          |
| `agents/tools/README.md` / `README.es.md` | Documentación de herramientas de agentes.                        |
| `services/README.md` / `README.es.md`     | Documentación de la carpeta de servicios.                        |
| `uis/README.md` / `README.es.md`          | Documentación de la carpeta de interfaces de usuario.            |
| `skills/README.md` / `README.es.md`       | Documentación de la carpeta de skills.                           |
| `mcps/README.md` / `README.es.md`         | Documentación de servidores MCP.                                 |
| `workflows/README.md` / `README.es.md`    | Documentación de flujos de trabajo.                              |
| `data/README.md` / `README.es.md`         | Documentación de la carpeta de datos.                            |
| `infra/README.md` / `README.es.md`        | Documentación de infraestructura.                                |
| `docs/README.md` / `README.es.md`         | Documentación transversal.                                       |
| `scripts/README.md` / `README.es.md`      | Documentación de scripts auxiliares.                             |
| `internal/README.md` / `README.es.md`     | Documentación de herramientas internas.                          |
| `packages/README.md` / `README.es.md`     | Documentación de paquetes compartidos.                           |
| `shared/README.md` / `README.es.md`       | Documentación de recursos compartidos.                           |
| Cualquier `.gitkeep`                      | Archivos de marcador de posición en carpetas vacías.             |

### 4. Contexto obligatorio (lectura previa)

El agente debe leer estos documentos **antes de comenzar cualquier tarea**, en este orden:

1. `BRIEFING.md` — Briefing oficial de HealthCore.
2. `memory-bank/projectbrief.md` — Project Brief del proyecto.
3. `memory-bank/techContext.md` — Contexto tecnológico del proyecto.
4. `memory-bank/progress.md` — Seguimiento del progreso.
5. `AGENTS.md` — Manual general de funcionamiento de los agentes.

---

## Reglas de Conducta

### R1. Fuente única de verdad

- `BRIEFING.md` es la fuente única de verdad del proyecto. Cualquier decisión debe estar alineada con él.
- Los archivos del banco de memoria (`memory-bank/`) derivan de `BRIEFING.md` y deben mantenerse sincronizados.
- Si existe conflicto entre documentos, `BRIEFING.md` prevalece sobre el banco de memoria, y el banco de memoria debe corregirse.

### R2. Prohibición de inventar

- No se deben inventar datos, cifras, nombres, tecnologías, requisitos, objetivos ni decisiones que no estén documentados en `BRIEFING.md` o en los archivos del banco de memoria.
- Si falta información para completar una tarea, debe señalarse como **pendiente de definir** en lugar de inventarla. La tarea queda registrada como deuda técnica.

### R3. Tecnologías confirmadas vs pendientes

- Solo deben tratarse como **confirmadas** las tecnologías verificables en archivos reales del repositorio:
  - Python 3.12, Node.js 22, Ubuntu 24.04, Docker, pnpm, uv (verificados en `.devcontainer/devcontainer.json`).
  - `@repo/shared-types` v0.0.1 (verificado en `packages/shared/package.json`).
- Las tecnologías mencionadas en READMEs de la plantilla (FastAPI, n8n, React, etc.) son **sugerencias orientativas**, no decisiones adoptadas para HealthCore.
- Cualquier tecnología no confirmada debe marcarse como **pendiente de definir**.

### R4. Respeto a la estructura del monorepo

- No se permite crear carpetas, archivos o estructuras fuera de las ubicaciones definidas en la sección Scope de esta regla.
- **Prohibiciones explícitas:**
  - Crear una API fuera de `services/`.
  - Crear un frontend fuera de `uis/website` o `uis/backoffice`.
  - Crear un agente fuera de `agents/`.
  - Crear carpetas `src/` o `app/` en la raíz del repositorio.
  - Crear `docker-compose.yml` fuera de `infra/`.
  - Duplicar tipos o entidades en múltiples ubicaciones (los tipos compartidos van en `packages/shared/types/`).
- Cualquier excepción requiere autorización explícita del usuario.

### R5. Sin código de producto no autorizado

- No se debe crear código de aplicación (APIs, frontends, agentes funcionales) a menos que el hito actual o una instrucción explícita del usuario lo requieran.
- En el estado actual del proyecto (hito AI-driven Engineering), solo se permite crear documentación, reglas y configuración. El código de producto corresponde a hitos posteriores.

### R6. Idioma de los artefactos

- Documentos del proyecto (`BRIEFING.md`, `AGENTS.md`, `memory-bank/*`, reglas): **español**.
- Código fuente (Python, TypeScript, etc.): identificadores y nomenclatura en **inglés**.
- READMEs existentes: respetar el idioma original en que fueron creados.

### R7. Documentación por componente

- Cada nuevo agente, skill, servicio, frontend, pipeline o herramienta debe incluir su propia documentación (README) explicando propósito, uso, dependencias y cómo probarlo.
- Seguir el formato de los READMEs existentes en la plantilla.

### R8. Actualización del banco de memoria

El banco de memoria debe actualizarse ante estos eventos:

| Evento                                          | Archivos a actualizar            |
| :---------------------------------------------- | :------------------------------- |
| Se modifica `BRIEFING.md`                       | `projectbrief.md`, `progress.md` |
| Se confirma una tecnología del stack            | `techContext.md`, `progress.md`  |
| Se crea una nueva carpeta de producto           | `techContext.md`, `progress.md`  |
| Se completa un hito o milestone                 | `progress.md`                    |
| Se añade o modifica un caso de uso IA           | `projectbrief.md`, `progress.md` |
| Se identifica una nueva restricción o normativa | `techContext.md`                 |
| Cambia la estructura del monorepo               | `techContext.md`                 |
| Se completa una tarea pendiente                 | `progress.md`                    |

Procedimiento de actualización:

1. Leer el archivo actual del banco de memoria.
2. Identificar las secciones afectadas por el cambio.
3. Realizar la actualización manteniendo el formato y estilo existentes.
4. Actualizar la fecha de `Última actualización` en el encabezado.
5. Verificar que los cambios no introduzcan incoherencias con otros archivos del banco de memoria ni con `BRIEFING.md`.

### R9. Procedimiento pre-commit obligatorio

Antes de realizar cualquier commit, el agente debe seguir estos **cinco pasos en orden**, según lo establecido en la sección 9 de `AGENTS.md`:

1. **Revisar todos los cambios realizados** — Listar archivos modificados, creados y eliminados. Verificar que ningún cambio afecta a archivos protegidos ni crea estructuras paralelas prohibidas.
2. **Ejecutar las pruebas y comprobaciones disponibles** — Ejecutar las herramientas de verificación configuradas en el proyecto. No inventar comandos de prueba que no existan.
3. **Revisar errores y posibles problemas de seguridad** — Verificar que no hay credenciales hardcodeadas, datos PHI, información sensible, ni vulnerabilidades. Confirmar que se respetan HIPAA y RGPD.
4. **Actualizar documentación y banco de memoria cuando corresponda** — Seguir la regla R8 de esta misma regla.
5. **Presentar un resumen de los cambios y esperar autorización** — Elaborar un resumen estructurado con archivos modificados, creados, resumen de cambios, pruebas realizadas, seguridad revisada, documentación actualizada y pendientes. **No realizar el commit hasta recibir autorización explícita del usuario.**

### R10. Restricciones normativas (HIPAA / RGPD)

Cualquier código, documentación o dato generado debe cumplir:

- **HIPAA** (EE. UU.: Texas, Florida, Georgia): No incluir PHI (Protected Health Information) real. Cifrado, control de acceso y auditoría en sistemas que manejen datos de salud.
- **RGPD** (Reino Unido: Londres, Manchester): Consentimiento explícito, derecho al olvido, portabilidad de datos. Notificación de brechas en 72h.

---

## Comprobaciones de la Regla

### Antes de cada operación

1. ✅ Leer `BRIEFING.md` + `memory-bank/*` + `AGENTS.md` (contexto obligatorio).
2. ✅ Verificar que la operación solicitada está dentro del scope de esta regla.
3. ✅ Confirmar que no se modificará ningún archivo protegido.
4. ✅ Confirmar que no se creará ninguna estructura paralela prohibida.
5. ✅ Confirmar que no se inventarán datos ni tecnologías.

### Después de cada operación

1. ✅ Verificar que los archivos modificados siguen siendo coherentes con `BRIEFING.md`.
2. ✅ Verificar que el banco de memoria refleja el estado actual del proyecto.
3. ✅ Verificar que no se han introducido secretos, PHI o datos sensibles.
4. ✅ Seguir el procedimiento pre-commit (R9) antes de cualquier commit.

---

## Relación con otros documentos

| Documento                     | Relación                                                   |
| :---------------------------- | :--------------------------------------------------------- |
| `AGENTS.md`                   | Documento padre. Esta regla lo complementa y lo sigue.     |
| `BRIEFING.md`                 | Fuente única de verdad del proyecto.                       |
| `memory-bank/projectbrief.md` | Banco de memoria. Debe estar sincronizado con BRIEFING.md. |
| `memory-bank/techContext.md`  | Banco de memoria. Contexto tecnológico del proyecto.       |
| `memory-bank/progress.md`     | Banco de memoria. Seguimiento del progreso.                |
| `company-choice.md`           | Documento de selección de empresa. No modificar.           |
| `CONTEXT.es.md`               | Fuente original del briefing. No modificar.                |
| READMEs de carpetas           | Documentación de cada capa del monorepo. No modificar.     |

---

## Incumplimiento

El incumplimiento de cualquiera de las reglas anteriores debe registrarse como una desviación en `memory-bank/progress.md` y corregirse antes de proceder con cualquier commit. Las desviaciones graves (modificación de archivos protegidos, invención de datos, creación de estructuras paralelas) requieren revisión del usuario antes de continuar.
