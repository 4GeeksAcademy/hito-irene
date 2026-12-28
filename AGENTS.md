# AGENTS.md — Manual General de Agentes de IA

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Documento:** Manual de funcionamiento de los agentes de IA
> **Última actualización:** 2026-12-15

---

## 1. Objetivo y Alcance

Este documento define las normas, procedimientos y buenas prácticas que deben seguir **todos los agentes de inteligencia artificial** que trabajen en el proyecto HealthCore dentro del monorepo `/workspaces/hito-irene`.

### Alcance

Aplica a:

- **Agentes de desarrollo:** Asistentes de IA (como Copilot) que generan, modifican o revisan código en el repositorio.
- **Agentes de producto:** Los agentes de IA que se desarrollen como parte del sistema HealthCore Digital, alojados en `agents/`.
- **Skills y herramientas:** Las capacidades reutilizables en `skills/` y `agents/tools/`.
- **Cualquier automatización o script** que opere sobre el repositorio.

### Objetivos

1. Garantizar que todo el trabajo realizado por agentes de IA sea coherente con el contexto del proyecto.
2. Proteger la integridad de los archivos existentes y la estructura del monorepo.
3. Mantener la documentación actualizada como fuente única de verdad.
4. Asegurar que los cambios se revisen, validen y autoricen antes de integrarse.
5. Respetar las restricciones normativas (HIPAA / RGPD) y técnicas del proyecto.

---

## 2. Contexto Obligatorio Antes de Trabajar

Antes de realizar cualquier tarea en el repositorio, el agente debe leer y comprender los siguientes documentos en este orden:

| Orden | Documento                         | Propósito                                                                                                                                                                    |
| :---- | :-------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | **`BRIEFING.md`** (raíz del repo) | Briefing oficial de HealthCore: empresa, problemas, objetivos, departamentos, casos de uso IA, entidades de datos, normativas, indicadores del negocio y stack tecnológico.  |
| 2     | **`memory-bank/projectbrief.md`** | Project Brief con la identidad de HealthCore, problemas, objetivos, departamentos, usuarios, casos de uso IA, entidades y cifras clave del negocio.                          |
| 3     | **`memory-bank/techContext.md`**  | Contexto tecnológico: estructura real del monorepo, tecnologías confirmadas vs pendientes, arquitectura, restricciones, normativas aplicables y ubicación futura del código. |
| 4     | **`memory-bank/progress.md`**     | Seguimiento del progreso: estado inicial, hito actual, estado de BRIEFING.md, estado del banco de memoria, tareas pendientes y próximos milestones.                          |

### Regla

> Ningún agente debe comenzar a trabajar sin haber leído estos cuatro documentos. Si el agente no tiene acceso a alguno, debe solicitarlo antes de proceder.

---

## 3. Reglas Generales de Trabajo

### 3.1. Fuente única de verdad

- **`BRIEFING.md`** es el documento fuente de verdad del proyecto. Cualquier decisión debe estar alineada con él.
- Los archivos del banco de memoria (`memory-bank/`) derivan de `BRIEFING.md` y deben mantenerse sincronizados.
- **`CONTEXT.es.md`** es el documento original en español. No debe modificarse.
- **`CONTEXT.md`** es un placeholder en inglés. No debe modificarse sin decisión explícita.

### 3.2. Prohibición de inventar

- No se deben inventar datos, cifras, nombres, tecnologías, requisitos ni decisiones que no estén documentados en `BRIEFING.md` o en los archivos del banco de memoria.
- Si falta información, debe señalarse como **pendiente de definir** en lugar de inventarla.

### 3.3. Tecnologías confirmadas vs pendientes

- Solo deben tratarse como **confirmadas** las tecnologías verificables en archivos reales del repositorio (`.devcontainer/devcontainer.json`, `packages/shared/package.json`, etc.).
- Las tecnologías mencionadas en READMEs de la plantilla (FastAPI, n8n, React, etc.) son **sugerencias orientativas**, no decisiones adoptadas para HealthCore.
- Cualquier tecnología no confirmada debe marcarse como **pendiente de definir**.

### 3.4. Idioma de los artefactos

- Los documentos del proyecto (`BRIEFING.md`, `AGENTS.md`, `memory-bank/*`) se redactan en **español**, salvo que se especifique lo contrario.
- El código fuente (Python, TypeScript, etc.) utiliza nomenclatura e identificadores en **inglés**.
- Los READMEs existentes respetan el idioma original en que fueron creados.

### 3.5. Documentación por componente

- Cada nuevo agente, skill, servicio, frontend, pipeline o herramienta debe incluir su propia documentación (README) explicando propósito, uso, dependencias y cómo probarlo.
- Sigue el formato de los READMEs existentes en la plantilla.

---

## 4. Protección de Archivos y Carpetas Existentes

### 4.1. Archivos protegidos (NO modificar)

Los siguientes archivos no deben ser modificados bajo ninguna circunstancia:

| Archivo                                   | Motivo                                                           |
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
| `mcps/README.md` / `README.es.md`         | Documentación de la carpeta de servidores MCP.                   |
| `workflows/README.md` / `README.es.md`    | Documentación de flujos de trabajo.                              |
| `data/README.md` / `README.es.md`         | Documentación de la carpeta de datos.                            |
| `infra/README.md` / `README.es.md`        | Documentación de infraestructura.                                |
| `docs/README.md` / `README.es.md`         | Documentación transversal.                                       |
| `scripts/README.md` / `README.es.md`      | Documentación de scripts auxiliares.                             |
| `internal/README.md` / `README.es.md`     | Documentación de herramientas internas.                          |
| `packages/README.md` / `README.es.md`     | Documentación de paquetes compartidos.                           |
| `shared/README.md` / `README.es.md`       | Documentación de recursos compartidos.                           |
| Cualquier `.gitkeep`                      | Archivos de marcador de posición en carpetas vacías.             |

### 4.2. Archivos de solo lectura obligatoria

Los siguientes archivos deben **leerse** antes de trabajar en sus respectivas áreas, pero **no modificarse**:

| Archivo                           | Cuándo leerlo                                                                         |
| :-------------------------------- | :------------------------------------------------------------------------------------ |
| `.devcontainer/devcontainer.json` | Antes de cualquier tarea que involucre entorno de desarrollo, dependencias o puertos. |
| `packages/shared/package.json`    | Antes de trabajar con tipos compartidos o dependencias JS/TS.                         |
| `packages/shared/types/index.ts`  | Antes de definir nuevas entidades o tipos de datos.                                   |
| `agents/_template/agent.py`       | Antes de crear un nuevo agente en `agents/`.                                          |

### 4.3. Nuevos archivos permitidos

Se pueden crear nuevos archivos en las siguientes ubicaciones siguiendo la estructura definida:

| Ubicación               | Tipo de archivo permitido                                     |
| :---------------------- | :------------------------------------------------------------ |
| `BRIEFING.md` (raíz)    | ✅ Actualizable — documento fuente de verdad del proyecto.    |
| `AGENTS.md` (raíz)      | ✅ Actualizable — este manual.                                |
| `memory-bank/`          | ✅ Crear y actualizar — banco de memoria del proyecto.        |
| `agents/` (subcarpetas) | ✅ Crear nuevos agentes siguiendo el template.                |
| `agents/tools/`         | ✅ Crear nuevas herramientas reutilizables.                   |
| `skills/` (subcarpetas) | ✅ Crear nuevas skills siguiendo el template.                 |
| `uis/website/`          | ✅ Crear frontend público (cuando se defina la tecnología).   |
| `uis/backoffice/`       | ✅ Crear backoffice interno (cuando se defina la tecnología). |
| `services/`             | ✅ Crear API y workers (cuando se defina la tecnología).      |
| `data/`                 | ✅ Crear pipelines y datasets.                                |
| `mcps/`                 | ✅ Crear servidores MCP.                                      |
| `workflows/`            | ✅ Crear automatizaciones.                                    |
| `infra/`                | ✅ Crear configuraciones de infraestructura.                  |
| `docs/`                 | ✅ Crear documentación de arquitectura.                       |
| `packages/shared/`      | ✅ Ampliar tipos y utilidades compartidas.                    |
| `scripts/`              | ✅ Crear scripts auxiliares.                                  |
| `internal/`             | ✅ Crear herramientas internas del equipo.                    |

---

## 5. Arquitectura y Estructura del Monorepo

### 5.1. Estructura general

El repositorio es un **monorepo** organizado por capas. Cada carpeta tiene un propósito específico:

```
/ (raíz)
├── BRIEFING.md              # Briefing oficial de HealthCore
├── AGENTS.md                # Manual de agentes (este archivo)
├── CONTEXT.es.md            # Contexto de HealthCore en español (no modificar)
├── CONTEXT.md               # Placeholder en inglés (no modificar)
├── README.md / README.es.md # Guía de la plantilla (no modificar)
├── company-choice.md        # Documento de selección de empresa
├── .devcontainer/           # Configuración del entorno de desarrollo
│
├── uis/                     # Interfaces de usuario (frontends)
│   ├── website/             #   Sitio web público (por crear)
│   └── backoffice/          #   Panel de administración interno (por crear)
│
├── services/                # Backend / API (por crear)
│
├── agents/                  # Agentes de IA
│   ├── _template/           #   Plantilla base para nuevos agentes
│   └── tools/               #   Herramientas reutilizables para agentes
│
├── skills/                  # Capacidades reutilizables para agentes
│   ├── _template/
│   ├── code-review/
│   ├── data-analysis/
│   └── research/
│
├── mcps/                    # Servidores MCP (por crear)
├── workflows/               # Automatizaciones (por crear)
├── data/                    # Datos y pipelines (por crear)
│   ├── raw/
│   ├── pipelines/
│   ├── process/
│   └── eval/
│
├── packages/                # Librerías compartidas
│   └── shared/              #   @repo/shared-types (tipos base)
│
├── shared/                  # Recursos compartidos sueltos
├── infra/                   # Infraestructura (por crear)
├── docs/                    # Documentación transversal (por crear)
├── scripts/                 # Scripts auxiliares (por crear)
├── internal/                # Herramientas internas (por crear)
└── memory-bank/             # Banco de memoria del proyecto
```

### 5.2. Flujo de datos esperado

El flujo de datos sigue esta dirección general, según la plantilla del monorepo:

```
data/raw/ → data/pipelines/ → data/process/ → services/ (API) → uis/ (frontends)
                                                    ↕
                                              agents/ (IA)
                                              skills/ (capacidades)
                                              mcps/ (conexión a datos)
```

### 5.3. Estado actual de cada capa

| Carpeta        | Estado    | Descripción                                                               |
| :------------- | :-------- | :------------------------------------------------------------------------ |
| `uis/`         | Vacío     | Solo READMEs. Sin `website/` ni `backoffice/` creados.                    |
| `services/`    | Vacío     | Solo READMEs. Sin API ni workers creados.                                 |
| `agents/`      | Esqueleto | Template vacío (`agent.py` sin código) + carpeta `tools/` vacía.          |
| `skills/`      | Parcial   | `data-analysis/` tiene script pandas y métricas. El resto son esqueletos. |
| `mcps/`        | Vacío     | Solo READMEs. Sin servidores MCP creados.                                 |
| `workflows/`   | Vacío     | Solo READMEs. Sin flujos creados.                                         |
| `data/`        | Vacío     | Solo READMEs. Sin datos ni pipelines.                                     |
| `packages/`    | Mínimo    | `@repo/shared-types` con tipos placeholder (Id, BaseEntity).              |
| `infra/`       | Vacío     | Sin docker-compose.yml, Dockerfiles ni configs de despliegue.             |
| `docs/`        | Vacío     | Sin documentación de arquitectura.                                        |
| `memory-bank/` | Creado    | Project Brief, Tech Context y Progress.                                   |

---

## 6. Ubicación del Futuro Código de Producto

El código de producto de HealthCore Digital se ubicará en las siguientes rutas, según la estructura definida por la plantilla de 4Geeks. **Ninguna de estas carpetas existe aún**; están pendientes de crear durante el desarrollo.

### 6.1. `/uis/website` — Sitio web público

- **Propósito:** Presencia web pública de HealthCore.
- **Tipo:** Frontend orientado al paciente (información corporativa, portal de pacientes, reserva de citas).
- **Tecnología:** **Pendiente de definir** (la plantilla sugiere React, pero no es vinculante).
- **Documentación de referencia:** `uis/README.md`.

> Según `uis/README.md`: _"The two main projects stored here are: **`website`** — the company's public-facing web presence."_

### 6.2. `/uis/backoffice` — Panel de administración interno

- **Propósito:** Aplicación interna para la gestión de HealthCore.
- **Tipo:** Frontend para operaciones clínicas, facturación, RR. HH., cumplimiento y dashboard ejecutivo.
- **Tecnología:** **Pendiente de definir**.
- **Documentación de referencia:** `uis/README.md`.

> Según `uis/README.md`: _"**`backoffice`** — the internal admin application. This is the ideal place to develop multiple solutions within a single project: authentication, people management, operations management, internal communication, and other back-office capabilities."_

### 6.3. `/services` — API centralizada

- **Propósito:** Backend único que expone la lógica de negocio y los datos de HealthCore.
- **Tipo:** API REST (o similar) con routers por dominio: pacientes, citas, historial clínico, facturación, auditoría, personal.
- **Tecnología:** **Pendiente de definir** (la plantilla sugiere FastAPI, pero no es vinculante).
- **Documentación de referencia:** `services/README.md`.

> Según `services/README.md`: _"One **centralized FastAPI backend** for the whole company — a single entry point that keeps complexity low as the project grows."_

### 6.4. Otras ubicaciones del ecosistema

| Ruta               | Propósito                                                        | Estado                                   |
| :----------------- | :--------------------------------------------------------------- | :--------------------------------------- |
| `agents/`          | Agentes de IA (uno por subcarpeta)                               | Template disponible, sin agentes creados |
| `agents/tools/`    | Herramientas reutilizables para agentes                          | Vacío                                    |
| `skills/`          | Capacidades reutilizables (data-analysis, code-review, research) | Parcial                                  |
| `data/raw/`        | Datos fuente sin procesar                                        | Vacío                                    |
| `data/pipelines/`  | Scripts ETL/ELT                                                  | Vacío                                    |
| `data/process/`    | Datos procesados                                                 | Vacío                                    |
| `data/eval/`       | Conjuntos de evaluación                                          | Vacío                                    |
| `mcps/`            | Servidores MCP                                                   | Vacío                                    |
| `workflows/`       | Automatizaciones (n8n u otro)                                    | Vacío                                    |
| `infra/`           | Docker, Terraform, despliegue                                    | Vacío                                    |
| `packages/shared/` | Tipos y librerías compartidas                                    | Mínimo (types placeholder)               |
| `docs/`            | Documentación de arquitectura                                    | Vacío                                    |
| `scripts/`         | Scripts auxiliares                                               | Vacío                                    |
| `internal/`        | Herramientas internas del equipo                                 | Vacío                                    |

---

## 7. Prohibición de Crear Estructuras Paralelas

### 7.1. Regla fundamental

> **No se permite crear carpetas, archivos o estructuras fuera de las ubicaciones definidas en este manual.**

Todo el código, documentación y recursos del proyecto **deben residir dentro de las carpetas establecidas** en la sección 5 de este documento.

### 7.2. Ejemplos de estructuras prohibidas

| Estructura prohibida                                | Motivo                                                                              |
| :-------------------------------------------------- | :---------------------------------------------------------------------------------- |
| Crear una API fuera de `services/`                  | Rompe la organización por capas del monorepo.                                       |
| Crear un frontend fuera de `uis/`                   | Debe ir en `uis/website` o `uis/backoffice`.                                        |
| Crear un agente fuera de `agents/`                  | Todos los agentes deben estar en `agents/`.                                         |
| Crear una carpeta `src/` o `app/` en la raíz        | La raíz solo debe contener los archivos de configuración y documentación definidos. |
| Crear un `docker-compose.yml` fuera de `infra/`     | La configuración de infraestructura pertenece a `infra/`.                           |
| Duplicar tipos o entidades en múltiples ubicaciones | Los tipos compartidos van en `packages/shared/types/`.                              |

### 7.3. Excepciones

La única excepción es la creación de nuevos archivos en las ubicaciones permitidas listadas en la sección 4.3. Cualquier otra ubicación requiere autorización explícita.

---

## 8. Actualización Obligatoria del Banco de Memoria

### 8.1. Cuándo actualizar

El banco de memoria (`memory-bank/`) debe actualizarse **siempre** que ocurra alguno de los siguientes eventos:

| Evento                                                                    | Archivos a actualizar                                                 |
| :------------------------------------------------------------------------ | :-------------------------------------------------------------------- |
| Se modifica `BRIEFING.md`                                                 | `projectbrief.md`, `progress.md`                                      |
| Se confirma una tecnología del stack                                      | `techContext.md` (mover de "pendiente" a "confirmada"), `progress.md` |
| Se crea una nueva carpeta de producto (`services/`, `uis/website/`, etc.) | `techContext.md` (actualizar estado), `progress.md`                   |
| Se completa un hito o milestone                                           | `progress.md`                                                         |
| Se añade o modifica un caso de uso IA                                     | `projectbrief.md`, `progress.md`                                      |
| Se identifica una nueva restricción o normativa                           | `techContext.md`                                                      |
| Cambia la estructura del monorepo                                         | `techContext.md`                                                      |
| Se completa una tarea pendiente                                           | `progress.md`                                                         |

### 8.2. Procedimiento de actualización

1. Leer el archivo actual del banco de memoria.
2. Identificar las secciones afectadas por el cambio.
3. Realizar la actualización manteniendo el formato y estilo existentes.
4. Actualizar la fecha de `Última actualización` en el encabezado.
5. Verificar que los cambios no introduzcan incoherencias con otros archivos del banco de memoria ni con `BRIEFING.md`.

### 8.3. Regla de sincronización

> El banco de memoria debe reflejar fielmente el estado actual del proyecto. Cualquier discrepancia entre `BRIEFING.md`, los archivos del banco de memoria y la realidad del repositorio debe corregirse inmediatamente.

---

## 9. Procedimiento Obligatorio Antes de Realizar un Commit

Antes de realizar cualquier commit en el repositorio, el agente debe seguir obligatoriamente estos **cinco pasos en orden**:

### Paso 1: Revisar todos los cambios realizados

- Listar todos los archivos modificados, creados y eliminados.
- Verificar que cada cambio está justificado y alineado con `BRIEFING.md`.
- Confirmar que no se han modificado archivos protegidos (sección 4.1).
- Confirmar que no se han creado estructuras paralelas prohibidas (sección 7).
- Revisar el diff de cada archivo modificado para detectar errores evidentes.

### Paso 2: Ejecutar las pruebas y comprobaciones disponibles

- Ejecutar las herramientas de verificación que estén configuradas en el proyecto.
- En el estado actual del repositorio, las comprobaciones disponibles son:
  - **Lint/type-check de TypeScript** (si está configurado en `packages/shared/`): `cd packages/shared && npx tsc --noEmit` (o el comando definido en `package.json`).
  - **Sintaxis de Python**: Verificar que los archivos Python creados o modificados no tengan errores de sintaxis.
- Si no hay herramientas de prueba configuradas, documentar esta carencia como una tarea pendiente.
- **No inventar comandos de prueba que no existan.** Si no hay pruebas, se omite este paso y se registra la deuda técnica.

### Paso 3: Revisar errores y posibles problemas de seguridad

- Verificar que el código no contiene:
  - Credenciales, tokens, contraseñas o secretos hardcodeados.
  - Datos de pacientes reales o información de salud (PHI) en ejemplos, tests o documentación.
  - Comentarios con información sensible.
  - URLs de servicios internos o de producción.
  - Archivos de configuración con secretos.
- Verificar que los archivos nuevos respetan las restricciones normativas:
  - HIPAA (EE. UU.): cifrado, control de acceso, auditoría.
  - RGPD (Reino Unido): consentimiento, derecho al olvido, portabilidad.
- Revisar que no se introducen vulnerabilidades conocidas (inyección SQL, XSS, exposición de datos).

### Paso 4: Actualizar documentación y banco de memoria cuando corresponda

- Si los cambios afectan al proyecto (nuevas funcionalidades, decisiones técnicas, cambios en la estructura), actualizar:
  - `BRIEFING.md` si cambia el alcance, los casos de uso o las entidades.
  - `memory-bank/projectbrief.md` si cambian los problemas, objetivos, departamentos o usuarios.
  - `memory-bank/techContext.md` si cambian las tecnologías, la arquitectura o las restricciones.
  - `memory-bank/progress.md` si se completa una tarea, se avanza en un hito o cambia el estado del proyecto.
- Si los cambios son puramente técnicos (refactorización, corrección de bugs), actualizar solo `progress.md` si corresponde.
- Seguir el procedimiento de actualización del banco de memoria (sección 8.2).

### Paso 5: Presentar un resumen de los cambios y esperar autorización

- Elaborar un resumen estructurado con:
  - **Archivos modificados** (ruta y tipo de cambio: creación, modificación, eliminación).
  - **Archivos creados** (ruta y propósito).
  - **Resumen de cambios** (qué se ha hecho y por qué).
  - **Pruebas realizadas** (qué se ha ejecutado y resultado).
  - **Problemas de seguridad revisados** (confirmar que no se han introducido).
  - **Documentación actualizada** (qué archivos se han actualizado).
  - **Pendientes** (si queda algo por hacer).
- **No realizar el commit hasta recibir autorización explícita del usuario.**

---

## 10. Procedimiento de Entrega (Commit)

Una vez completados los cinco pasos anteriores y recibida la autorización del usuario:

1. Añadir los archivos al área de staging con `git add`.
2. Crear el commit con un mensaje descriptivo siguiendo las convenciones del proyecto.
3. Si el repositorio tiene políticas de ramas, crear una rama separada para los cambios.
4. Si está configurado, crear un Pull Request para revisión.

> **Nota:** Este paso solo debe ejecutarse cuando el usuario lo autorice explícitamente tras el paso 5.

---

## 11. Fuente del Documento

Este documento se ha elaborado a partir de:

- **`BRIEFING.md`** — Briefing oficial de HealthCore.
- **`memory-bank/projectbrief.md`** — Project Brief del proyecto.
- **`memory-bank/techContext.md`** — Contexto tecnológico del proyecto.
- **`memory-bank/progress.md`** — Seguimiento del progreso.
- **`README.md`** — Guía de la plantilla del monorepo 4Geeks.
- **`agents/README.md`** — Documentación de la carpeta de agentes.
- **`agents/README.es.md`** — Documentación en español de la carpeta de agentes.
- **`services/README.md`** — Documentación de la carpeta de servicios.
- **`uis/README.md`** — Documentación de la carpeta de interfaces de usuario.
- **`.devcontainer/devcontainer.json`** — Configuración del entorno de desarrollo.
- **`packages/shared/package.json`** — Definición del paquete de tipos compartidos.
- **`company-choice.md`** — Documento de selección de HealthCore.
