# Tech Context — HealthCore

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Documento:** Contexto Tecnológico / Banco de Memoria
> **Última actualización:** 2026-12-15

---

## 1. Estructura Real del Monorepo

El repositorio es una **plantilla base (starter template)** de 4Geeks Academy para el proyecto transversal de AI Engineering. Actualmente proporciona una estructura de carpetas y documentación esqueleto, sin aplicaciones ejecutables ni scripts globales en la raíz.

```
/
├── BRIEFING.md              # Briefing oficial de HealthCore (creado)
├── CONTEXT.es.md            # Contexto de HealthCore en español (no modificar)
├── CONTEXT.md               # Placeholder en inglés (no reemplazado aún)
├── README.md / README.es.md # Guía de la plantilla (no modificar)
├── company-choice.md        # Documento de selección de empresa
├── .devcontainer/           # Configuración del entorno de desarrollo
│   └── devcontainer.json
│
├── uis/                     # Interfaces de usuario (vacío, solo READMEs)
├── services/                # Backend / API (vacío, solo READMEs)
├── agents/                  # Agentes de IA
│   ├── _template/           #   Plantilla base para nuevos agentes
│   │   ├── agent.py         #   Archivo Python vacío
│   │   └── tests/           #   Carpeta de tests vacía
│   └── tools/               #   Herramientas reutilizables para agentes (vacío)
│
├── skills/                  # Capacidades reutilizables para agentes
│   ├── _template/           #   Plantilla de skill (SKILL.md vacío)
│   ├── code-review/         #   Skill de code review (carpeta vacía con .gitkeep)
│   ├── data-analysis/       #   Skill de análisis de datos
│   │   ├── resources/common_metrics.md
│   │   └── scripts/pandas_clean.py
│   └── research/            #   Skill de investigación (carpeta vacía con .gitkeep)
│
├── mcps/                    # Servidores MCP (vacío, solo READMEs)
├── workflows/               # Automatizaciones n8n (vacío, solo READMEs)
├── data/                    # Datos y pipelines (vacío, solo READMEs)
│   ├── raw/
│   ├── pipelines/
│   ├── process/
│   └── eval/
│
├── packages/                # Librerías compartidas
│   └── shared/
│       ├── package.json     # @repo/shared-types v0.0.1
│       └── types/index.ts   # Tipos base (Id, BaseEntity)
│
├── shared/                  # Recursos compartidos sueltos (vacío)
├── infra/                   # Infraestructura (vacío, solo READMEs)
├── docs/                    # Documentación transversal (vacío, solo READMEs)
├── scripts/                 # Scripts auxiliares (vacío, solo READMEs)
└── internal/                # Herramientas internas (vacío, solo READMEs)
```

### Estado actual de cada capa

| Carpeta        | Estado       | Contenido                                                                 |
| :------------- | :----------- | :------------------------------------------------------------------------ |
| `uis/`         | Vacío        | Solo READMEs. Sin `website/` ni `backoffice/` creados.                    |
| `services/`    | Vacío        | Solo READMEs. Sin API ni workers creados.                                 |
| `agents/`      | Esqueleto    | Template vacío (`agent.py` sin código) + carpeta `tools/` vacía.          |
| `skills/`      | Parcial      | `data-analysis/` tiene script pandas y métricas. El resto son esqueletos. |
| `mcps/`        | Vacío        | Solo READMEs. Sin servidores MCP creados.                                 |
| `workflows/`   | Vacío        | Solo READMEs. Sin flujos n8n creados.                                     |
| `data/`        | Vacío        | Solo READMEs. Sin datos ni pipelines.                                     |
| `packages/`    | Mínimo       | `@repo/shared-types` con tipos placeholder (Id, BaseEntity).              |
| `infra/`       | Vacío        | Sin docker-compose.yml, Dockerfiles ni configs de despliegue.             |
| `docs/`        | Vacío        | Sin documentación de arquitectura.                                        |
| `memory-bank/` | Creado ahora | Project Brief, Tech Context y Progress.                                   |

---

## 2. Tecnologías Confirmadas

Las siguientes tecnologías están **verificadas mediante archivos reales** del repositorio:

| Componente                        | Tecnología                        | Versión | Fuente de verificación                                       |
| :-------------------------------- | :-------------------------------- | :------ | :----------------------------------------------------------- |
| **Lenguaje de scripting/backend** | Python                            | 3.12    | `.devcontainer/devcontainer.json`                            |
| **Lenguaje frontend**             | TypeScript / Node.js              | 22      | `.devcontainer/devcontainer.json`                            |
| **Sistema operativo (dev)**       | Ubuntu                            | 24.04   | `.devcontainer/devcontainer.json`                            |
| **Contenedores**                  | Docker                            | —       | `.devcontainer/devcontainer.json` (docker-outside-of-docker) |
| **Gestor de paquetes JS**         | pnpm                              | latest  | `postCreateCommand` en devcontainer.json                     |
| **Gestor de proyectos Python**    | uv                                | latest  | `postCreateCommand` en devcontainer.json                     |
| **Tipos compartidos**             | TypeScript (`@repo/shared-types`) | 0.0.1   | `packages/shared/package.json`                               |

---

## 3. Tecnologías Pendientes de Decisión

Las siguientes decisiones tecnológicas **no están definidas** y deberán tomarse durante la planificación técnica del proyecto:

| Capa                           | Estado      | Preguntas pendientes                                                         |
| :----------------------------- | :---------- | :--------------------------------------------------------------------------- |
| **Frontend (UIs)**             | Por definir | ¿React, Vue, Angular? ¿Streamlit para dashboards?                            |
| **Backend (API)**              | Por definir | ¿FastAPI, Flask, Django? La plantilla sugiere FastAPI pero no es vinculante. |
| **Framework de agentes**       | Por definir | ¿LangChain, CrewAI, AutoGen, Smolagents?                                     |
| **Workflows / Automatización** | Por definir | ¿n8n, Make, Temporal, Prefect? La plantilla sugiere n8n.                     |
| **Base de datos**              | Por definir | ¿PostgreSQL, MongoDB, SQLite para desarrollo?                                |
| **Infraestructura Cloud**      | Por definir | ¿AWS, Azure, GCP? ¿Serverless, VPS?                                          |
| **Modelos de IA**              | Por definir | ¿OpenAI, Claude, Llama, modelos locales?                                     |
| **MCP Servers**                | Por definir | ¿Qué servidores MCP serán necesarios?                                        |
| **Autenticación**              | Por definir | ¿Auth0, Clerk, Firebase Auth, JWT propio?                                    |
| **Monitorización**             | Por definir | ¿Prometheus, Grafana, Datadog, Sentry?                                       |

> **Nota importante:** El README de la plantilla (`README.md`) y los READMEs de las subcarpetas mencionan ciertas tecnologías (FastAPI para `services/`, n8n para `workflows/`, React para `uis/`) como **sugerencias orientativas de la plantilla**, no como decisiones técnicas adoptadas para HealthCore. Estas recomendaciones deberán evaluarse y confirmarse o rechazarse durante el desarrollo.

---

## 4. Arquitectura Existente y Objetivos Técnicos

### Arquitectura actual

Actualmente no existe una arquitectura implementada. El repositorio es un **monorepo esqueleto** con la estructura de carpetas definida pero sin código funcional.

### Objetivos técnicos del proyecto (HealthCore Digital)

Según el briefing, el sistema HealthCore Digital debe proporcionar:

1. **Capa unificada de datos (API central):** Un backend que consolide los datos de las 12 clínicas, superando la fragmentación actual de los sistemas HCE entre EE. UU. y Reino Unido.
2. **Herramientas automatizadas:** Sistemas que automaticen procesos manuales (facturación, recordatorios, cumplimiento).
3. **Integraciones de IA:** Cuatro casos de uso de IA (documentación clínica, predicción de no-shows, codificación de facturación, búsqueda semántica de cumplimiento).
4. **Panel de control ejecutivo:** Dashboard en tiempo real para la CEO y la dirección.

### Flujo de datos esperado (según la plantilla)

```
data/raw/ → data/pipelines/ → data/process/ → services/ (API) → uis/ (frontends)
                                                    ↕
                                              agents/ (IA)
                                              skills/ (capacidades)
                                              mcps/ (conexión a datos)
```

---

## 5. Restricciones del Proyecto

### Restricciones de la plantilla 4Geeks

1. **Monorepo obligatorio:** Todo el código debe residir en este repositorio, organizado por capas.
2. **Sin microservicios prematuros:** Se recomienda empezar con una API centralizada en `services/` y solo extraer workers cuando sea estrictamente necesario.
3. **Documentación por componente:** Cada nueva app, servicio, agente o pipeline debe incluir su propia subcarpeta con README.
4. **Contexto único de empresa:** `BRIEFING.md` (y originalmente `CONTEXT.es.md`) es la fuente única de verdad del dominio.
5. **Dev Container como entorno estándar:** El desarrollo debe realizarse dentro del contenedor definido en `.devcontainer/devcontainer.json`.

### Restricciones de HealthCore (derivadas del briefing)

1. **Cumplimiento normativo dual:** Cualquier sistema debe cumplir HIPAA (EE. UU.) y RGPD (Reino Unido) según la jurisdicción del paciente.
2. **Datos sensibles:** La información de salud (PHI en EE. UU., datos de salud en UK) requiere cifrado, control de acceso y auditoría.
3. **Operación transfronteriza:** Los datos fluyen entre EE. UU. y Reino Unido, lo que implica restricciones de transferencia internacional de datos.
4. **Sistemas heredados:** Existen sistemas HCE preexistentes con los que habrá que integrarse (no se parte de cero en TI).

---

## 6. Normativas Aplicables

| Normativa       | Jurisdicción                      | Implicaciones técnicas                                                                                                                           |
| :-------------- | :-------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| **HIPAA**       | EE. UU. (Texas, Florida, Georgia) | Cifrado de datos en reposo y en tránsito, controles de acceso, logs de auditoría, notificación de brechas, acuerdos BAA con proveedores.         |
| **RGPD (GDPR)** | Reino Unido (Londres, Manchester) | Consentimiento explícito, derecho al olvido, portabilidad de datos, notificación de brechas en 72h, DPO, registro de actividades de tratamiento. |

Ambas normativas deben cumplirse simultáneamente. Cualquier sistema o herramienta desarrollada debe garantizar el cumplimiento de la normativa correspondiente según la jurisdicción del paciente.

---

## 7. Ubicación Futura del Código

Según la estructura definida por la plantilla de 4Geeks:

### `/uis/website` — Sitio web público

- **Propósito:** Presencia web pública de HealthCore.
- **Tipo:** Frontend orientado al paciente (información corporativa, portal de pacientes, reserva de citas).
- **Estado actual:** No existe. Carpeta por crear.
- **Tecnología:** Pendiente de definir (React, Vue, etc.).

> Según `uis/README.md`: "The two main projects stored here are: **`website`** — the company's public-facing web presence."

### `/uis/backoffice` — Panel de administración interno

- **Propósito:** Aplicación interna para la gestión de HealthCore.
- **Tipo:** Frontend para operaciones clínicas, facturación, RR. HH., cumplimiento y dashboard ejecutivo.
- **Estado actual:** No existe. Carpeta por crear.
- **Tecnología:** Pendiente de definir.

> Según `uis/README.md`: "**`backoffice`** — the internal admin application. This is the ideal place to develop multiple solutions within a single project: authentication, people management, operations management, internal communication, and other back-office capabilities."

### `/services` — API centralizada

- **Propósito:** Backend único que expone la lógica de negocio y los datos de HealthCore.
- **Tipo:** API REST (o similar) con routers por dominio: pacientes, citas, historial clínico, facturación, auditoría, personal.
- **Estado actual:** No existe. Carpeta por crear.
- **Tecnología:** Pendiente de definir (la plantilla sugiere FastAPI).

> Según `services/README.md`: "One **centralized FastAPI backend** for the whole company — a single entry point that keeps complexity low as the project grows."

### Otras ubicaciones previstas

| Ruta               | Propósito                          | Estado                                   |
| :----------------- | :--------------------------------- | :--------------------------------------- |
| `agents/`          | Agentes de IA (uno por subcarpeta) | Template disponible, sin agentes creados |
| `data/raw/`        | Datos fuente sin procesar          | Vacío                                    |
| `data/pipelines/`  | Scripts ETL/ELT                    | Vacío                                    |
| `data/process/`    | Datos procesados                   | Vacío                                    |
| `data/eval/`       | Conjuntos de evaluación            | Vacío                                    |
| `mcps/`            | Servidores MCP                     | Vacío                                    |
| `workflows/`       | Flujos n8n                         | Vacío                                    |
| `infra/`           | Docker, Terraform, despliegue      | Vacío                                    |
| `packages/shared/` | Tipos y librerías compartidas      | Mínimo (types placeholder)               |
| `docs/`            | Documentación de arquitectura      | Vacío                                    |
| `scripts/`         | Scripts auxiliares                 | Vacío                                    |
| `internal/`        | Herramientas internas del equipo   | Vacío                                    |
| `shared/`          | Recursos compartidos sueltos       | Vacío                                    |

---

## 8. Puertos de Desarrollo (según devcontainer)

| Puerto | Servicio esperado      |
| :----- | :--------------------- |
| `3000` | Frontend de desarrollo |
| `8000` | API / Backend          |
| `5678` | n8n (workflows)        |

---

## 9. Fuente del Documento

Este documento se ha elaborado a partir de:

- **`BRIEFING.md`** — Briefing oficial de HealthCore.
- **`README.md`** — Guía de la plantilla del monorepo 4Geeks.
- **`uis/README.md`** — Documentación de la carpeta de interfaces de usuario.
- **`services/README.md`** — Documentación de la carpeta de servicios backend.
- **`agents/README.md`**, **`skills/README.md`**, **`mcps/README.md`**, **`workflows/README.md`**, etc. — READMEs de cada carpeta del monorepo.
- **`.devcontainer/devcontainer.json`** — Configuración del entorno de desarrollo.
- **`packages/shared/package.json`** — Definición del paquete de tipos compartidos.
