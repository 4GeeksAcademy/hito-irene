# Progress — HealthCore

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Documento:** Seguimiento de Progreso / Banco de Memoria
> **Última actualización:** 2026-12-15

---

## 1. Estado Inicial del Proyecto

El repositorio **/workspaces/hito-irene** se encuentra en su estado inicial como **plantilla base (starter template)** de 4Geeks Academy para el proyecto transversal de AI Engineering.

### Lo que existía antes de comenzar

| Elemento                        | Estado inicial                                                         |
| :------------------------------ | :--------------------------------------------------------------------- |
| **Estructura de carpetas**      | ✅ Plantilla completa con todas las capas del monorepo                 |
| **READMEs**                     | ✅ Documentación de cada carpeta en español e inglés                   |
| **Dev Container**               | ✅ Configurado con Python 3.12, Node.js 22, Docker, VS Code extensions |
| **`packages/shared/`**          | ✅ Esqueleto con `package.json` y `types/index.ts` (tipos placeholder) |
| **`skills/data-analysis/`**     | ✅ Script `pandas_clean.py` y `common_metrics.md`                      |
| **`agents/_template/agent.py`** | ✅ Archivo vacío listo para implementar                                |
| **`CONTEXT.es.md`**             | ✅ Briefing de HealthCore en español (completo)                        |
| **`CONTEXT.md`**                | ⚠️ Placeholder en inglés (sin reemplazar)                              |
| **`company-choice.md`**         | ✅ Documento de selección de HealthCore                                |
| **`BRIEFING.md`**               | ❌ No existía (creado ahora)                                           |
| **`AGENTS.md`**                 | ❌ No existía (creado ahora)                                           |
| **`memory-bank/`**              | ❌ No existía (creado ahora)                                           |
| **Código de aplicación**        | ❌ Ninguno (todo por construir)                                        |

### Lo que NO existía (y sigue sin existir)

- No hay aplicaciones frontend en `uis/`.
- No hay API ni servicios en `services/`.
- No hay agentes de IA implementados en `agents/`.
- No hay skills funcionales (excepto el script de pandas en `data-analysis/`).
- No hay servidores MCP en `mcps/`.
- No hay flujos de trabajo en `workflows/`.
- No hay pipelines de datos en `data/`.
- No hay configuración de infraestructura en `infra/`.
- No hay documentación de arquitectura en `docs/`.

---

## 2. Hito Actual: AI-driven Engineering (en curso)

Estamos trabajando en el **hito "AI-driven Engineering"** del programa de 4Geeks Academy. Este hito se centra en:

1. **Análisis del contexto empresarial** — Comprender HealthCore, sus problemas, departamentos y datos.
2. **Documentación del proyecto** — Crear y mantener la documentación fuente de verdad (`BRIEFING.md`).
3. **Banco de memoria** — Establecer la base de conocimiento del proyecto (`memory-bank/`).
4. **Planificación técnica** — Sentar las bases para el desarrollo futuro.

---

## 3. BRIEFING.md — Estado

| Aspecto                                | Estado                                                       |
| :------------------------------------- | :----------------------------------------------------------- |
| **Archivo**                            | ✅ `BRIEFING.md` creado en la raíz del repositorio           |
| **Fuente**                             | ✅ Extraído de `CONTEXT.es.md` (briefing oficial en español) |
| **Sección 1: Resumen Ejecutivo**       | ✅ Completo                                                  |
| **Sección 2: Departamentos**           | ✅ Completo                                                  |
| **Sección 3: Stakeholders**            | ✅ Completo                                                  |
| **Sección 4: Entidades de Datos**      | ✅ Completo                                                  |
| **Sección 5: Casos de Uso IA**         | ✅ Completo                                                  |
| **Sección 6: Normativas**              | ✅ Corregido — solo información jurisdiccional               |
| **Sección 7: Indicadores del Negocio** | ✅ Corregido — sin objetivos inventados                      |
| **Sección 8: Stack Tecnológico**       | ✅ Corregido — diferenciando confirmado vs pendiente         |
| **`CONTEXT.es.md`**                    | ✅ Sin modificar (se mantiene intacto como fuente original)  |
| **`CONTEXT.md`**                       | ⏳ Pendiente de decidir si se actualiza                      |

---

## 4. Banco de Memoria — Estado

| Archivo                       | Estado            | Descripción                                                                                                                                                             |
| :---------------------------- | :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `memory-bank/projectbrief.md` | ✅ **Completado** | 9 secciones: identidad, problemas, objetivos, departamentos, usuarios, casos de uso IA, entidades, cifras clave, fuentes.                                               |
| `memory-bank/techContext.md`  | ✅ **Completado** | 9 secciones: estructura del monorepo, tecnologías confirmadas, tecnologías pendientes, arquitectura, restricciones, normativas, ubicación del código, puertos, fuentes. |
| `memory-bank/progress.md`     | ✅ **Completado** | Este archivo. Estado inicial, hito actual, BRIEFING.md status, memory bank status, tareas pendientes, próximos milestones.                                              |

### Otros documentos

| Archivo                                  | Estado            | Descripción                                                                                                                                                                                                |
| :--------------------------------------- | :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md`                              | ✅ **Completado** | Manual general de funcionamiento de agentes de IA: 11 secciones con contexto, reglas, protección, arquitectura, procedimiento pre-commit y más.                                                            |
| `.agents/rules/healthcore-agent-rule.md` | ✅ **Completado** | Regla de trabajo para agentes: objetivo, scope detallado (documentación, código de producto, archivos protegidos, contexto obligatorio), 10 reglas de conducta, comprobaciones y procedimiento pre-commit. |
| `.agents/skills/project-review/SKILL.md` | ✅ **Completado** | Skill de revisión pre-commit: objetivo único, inputs, procedimiento (8 pasos), 12 criterios de aceptación (CA1-CA12) y formato de informe estructurado.                                                    |

---

## 5. Tareas Pendientes para Completar este Hito

### 5.1. Pendientes de documentación

- [ ] Decidir si se actualiza `CONTEXT.md` (inglés) para reflejar el contenido de HealthCore.
- [x] Revisión final de los 3 archivos del banco de memoria — completada (14/14 requisitos verificados).

### 5.2. Pendientes de planificación técnica

- [ ] **Definir stack frontend:** Decidir tecnología para `uis/website` y `uis/backoffice` (¿React, Vue, Angular?).
- [ ] **Definir stack backend:** Decidir framework para `services/` (¿FastAPI, Flask, Django?).
- [ ] **Definir framework de agentes:** Decidir tecnología para los agentes de IA (¿LangChain, CrewAI, AutoGen?).
- [ ] **Definir base de datos:** Decidir motor de base de datos (¿PostgreSQL, MongoDB?).
- [ ] **Definir infraestructura cloud:** Decidir proveedor y modelo de despliegue.
- [ ] **Definir modelo de IA:** Decidir proveedor de modelos (¿OpenAI, Claude, Llama?).
- [ ] **Definir autenticación:** Decidir sistema de autenticación y autorización.

### 5.3. Pendientes de implementación

- [ ] **Crear `uis/website/`** — Frontend público de HealthCore.
- [ ] **Crear `uis/backoffice/`** — Panel de administración interno.
- [ ] **Crear `services/`** — API centralizada de HealthCore.
- [ ] **Crear agentes de IA** — Implementar los 4 casos de uso (documentación clínica, predicción de no-shows, codificación de facturación, búsqueda de cumplimiento).
- [ ] **Configurar `data/`** — Pipelines de datos y almacenamiento.
- [ ] **Configurar `infra/`** — Docker, despliegue, CI/CD.
- [ ] **Configurar `workflows/`** — Automatizaciones (n8n u otro).
- [ ] **Configurar `mcps/`** — Servidores MCP necesarios.
- [ ] **Poblar `packages/shared/`** — Tipos y utilidades compartidas para HealthCore.

---

## 6. Próximos Milestones (Pendientes)

Estos son los hitos previsiblemente siguientes en el programa de 4Geeks Academy. No se ha trabajado en ninguno de ellos aún.

| Hito                             | Descripción estimada                                                 | Estado       |
| :------------------------------- | :------------------------------------------------------------------- | :----------- |
| **🧱 Data Engineering**          | Pipelines ETL, limpieza de datos, almacenamiento, modelado de datos. | ⏳ Pendiente |
| **🤖 AI Agent Development**      | Implementación de los agentes de IA para los casos de uso definidos. | ⏳ Pendiente |
| **🔗 Backend & API Development** | Desarrollo de la API central de HealthCore en `services/`.           | ⏳ Pendiente |
| **🎨 Frontend Development**      | Desarrollo de `uis/website` y `uis/backoffice`.                      | ⏳ Pendiente |
| **☁️ Infraestructura & DevOps**  | Dockerización, CI/CD, despliegue en cloud.                           | ⏳ Pendiente |
| **🧪 Testing & QA**              | Tests unitarios, de integración, de seguridad (HIPAA/RGPD).          | ⏳ Pendiente |
| **🚀 Deploy & Go-Live**          | Puesta en producción del sistema HealthCore Digital.                 | ⏳ Pendiente |

> **Nota:** Los nombres y el orden exacto de los milestones pueden variar según el programa formativo. Esta lista es una proyección basada en la estructura típica del bootcamp.

---

## 7. Resumen de Progreso

| Categoría                              | Completado            | Pendiente                    |
| :------------------------------------- | :-------------------- | :--------------------------- |
| Análisis del repositorio               | ✅                    | —                            |
| Briefing de empresa (BRIEFING.md)      | ✅ Creado y corregido | ✅ Revisión final completada |
| Manual de agentes (AGENTS.md)          | ✅ Creado             | —                            |
| Regla de agente (.agents/rules/)       | ✅ Creado             | —                            |
| Skill project-review (.agents/skills/) | ✅ Creado             | —                            |
| Banco de memoria (projectbrief.md)     | ✅                    | —                            |
| Banco de memoria (techContext.md)      | ✅                    | —                            |
| Banco de memoria (progress.md)         | ✅                    | —                            |
| Decisiones de stack tecnológico        | ❌                    | ⏳ 7 decisiones pendientes   |
| Implementación de código               | ❌                    | ⏳ Todo por construir        |
| Cumplimiento normativo (HIPAA/RGPD)    | ❌                    | ⏳ Por implementar           |
| Infraestructura y despliegue           | ❌                    | ⏳ Por definir               |
