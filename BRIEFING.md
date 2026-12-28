# HealthCore — Briefing Oficial del Proyecto

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Última actualización:** 2026-12-15

---

## 1. Resumen Ejecutivo y Diagnóstico

- **Empresa:** HealthCore (Servicios de Salud Ambulatoria fundada en 2011).
- **Alcance:** 12 clínicas en total: 9 en EE. UU. (Texas, Florida, Georgia) y 3 en el Reino Unido (Londres, Manchester).
- **Tamaño e Ingresos:** ~200 empleados y ~$28M USD en ingresos anuales.
- **Problema Principal:** La infraestructura tecnológica no ha crecido a la par de la empresa. Existen sistemas de historias clínicas electrónicas (HCE) fragmentados entre EE. UU. y el Reino Unido que no se comunican, una tasa de inasistencia a citas del 22% ($1.8M anuales en pérdidas), un 14% de denegación de reclamaciones de facturación en EE. UU., registros manuales en hojas de cálculo y falta de visibilidad en tiempo real para el equipo ejecutivo.
- **Objetivo del Sistema (HealthCore Digital):** Desarrollar una capa unificada de datos (API central), herramientas automatizadas e inteligencia artificial para optimizar la documentación clínica, predecir ausencias, mejorar el ciclo de facturación, supervisar el cumplimiento (HIPAA/RGPD) y dotar a la dirección ejecutiva de un panel de control unificado.

---

## 2. Departamentos y Problemáticas Específicas

| Departamento                          | Lider / Responsable                 | Problemática Clave                                                                                                                                                                        |
| :------------------------------------ | :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Operaciones Clínicas**              | Dr. Marcus Reid (~120 clínicos)     | Sistemas de HCE incompatibles entre EE. UU. y Reino Unido. 35 minutos diarios por clínico perdidos en papeleo manual. Falta de portabilidad del historial al cambiar de centro.           |
| **Experiencia y Acceso del Paciente** | Priya Nair (Londres)                | Sin reservas en línea unificadas. Tasa de inasistencia del 22% ($1.8M anuales perdidos) y falta de recordatorios o seguimientos proactivos.                                               |
| **Ciclo de Ingresos y Facturación**   | Tom Callahan                        | Tasa de rechazo de reclamaciones del 14% en EE. UU. (promedio del sector es 5-8%). Prácticas de codificación inconsistentes y gestión separada de facturación NHS/privada en Reino Unido. |
| **Cumplimiento y Gobernanza**         | Claire Whitfield                    | Operación bajo HIPAA (EE. UU.) y RGPD (Reino Unido) con registros de auditoría y acceso dispersos. Responder a solicitudes de datos de pacientes requiere trabajo manual intensivo.       |
| **Personas y Fuerza Laboral**         | Diane Foster                        | Proceso de contratación clínica lento (47 días). Seguimiento de formación médica continua (FMC) llevado manualmente en hojas de cálculo.                                                  |
| **Tecnología**                        | James Osei (Director de TI, Austin) | Mosaico de sistemas heredados sin capa de datos unificada, telemetría o alertas centralizadas. Los fallos se detectan solo cuando las clínicas llaman por teléfono.                       |
| **Liderazgo Ejecutivo**               | Dra. Sandra Okonkwo (CEO)           | Sin visión en tiempo real del negocio. Reportes semanales inconsistentes, manuales y desfasados por días. Imposibilidad de responder métricas básicas sin llamadas telefónicas.           |

---

## 3. Personajes y Stakeholders Principales

### 3.1. Liderazgo Ejecutivo

| Stakeholder             | Cargo | Necesidad / Expectativa                                                                                                                        |
| :---------------------- | :---- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dra. Sandra Okonkwo** | CEO   | Busca un panel ejecutivo unificado en tiempo real con reportes automáticos semanales y asistencia en lenguaje natural para toma de decisiones. |

### 3.2. Dirección por Departamento

| Stakeholder          | Cargo                                         | Necesidad / Expectativa                                                                                                                           |
| :------------------- | :-------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Dr. Marcus Reid**  | Director de Operaciones Clínicas              | Requiere una API unificada de HCE, asistencia de IA para notas clínicas y panel de flujo de pacientes.                                            |
| **Priya Nair**       | Gerente de Experiencia del Paciente (Londres) | Necesita plataforma de reservas unificada, recordatorios multicanal (SMS/Email/App) y modelos predictivos para ausencias.                         |
| **Tom Callahan**     | Gerente de Facturación                        | Busca revisión de reclamaciones asistida por IA, sugerencia automática de códigos médicos y analítica de denegaciones.                            |
| **Claire Whitfield** | Gerente de Cumplimiento                       | Exige un panel centralizado de cumplimiento normativo (HIPAA/RGPD), logs de auditoría unificados y automatización de solicitudes de datos (DSAR). |
| **Diane Foster**     | Gerente de RR. HH.                            | Requiere portal de empleados, seguimiento automatizado de FMC/licencias y chatbot para preguntas frecuentes.                                      |
| **James Osei**       | Director de TI (CTO) — Austin                 | Necesita API central de HealthCore, monitoreo en tiempo real, pipeline de datos y documentación técnica indexada para búsqueda semántica.         |

---

## 4. Estructura de Datos y Entidades Principales

### 4.1. Pacientes (`Patients`)

| Campo                        | Descripción                                           |
| :--------------------------- | :---------------------------------------------------- |
| `ID`                         | Identificador único del paciente                      |
| `Nombre`                     | Nombre completo del paciente                          |
| `Fecha de Nacimiento`        | Fecha de nacimiento                                   |
| `Contacto`                   | Información de contacto (teléfono, email)             |
| `Jurisdicción`               | US o UK                                               |
| `Historial`                  | Historial clínico del paciente                        |
| `Consentimientos HIPAA/RGPD` | Registro de consentimientos según normativa aplicable |

### 4.2. Citas (`Appointments`)

| Campo                               | Descripción                          |
| :---------------------------------- | :----------------------------------- |
| `ID`                                | Identificador único de la cita       |
| `Paciente_ID`                       | Referencia al paciente               |
| `Clínica_ID`                        | Referencia a la clínica              |
| `Médico_ID`                         | Referencia al médico                 |
| `Fecha/Hora`                        | Fecha y hora de la cita              |
| `Estado`                            | Confirmada, Cancelada, No-show       |
| `Riesgo de Inasistencia (IA score)` | Puntuación de riesgo generada por IA |

### 4.3. Historial Clínico (`ClinicalRecords`)

| Campo                      | Descripción                      |
| :------------------------- | :------------------------------- |
| `ID`                       | Identificador único del registro |
| `Paciente_ID`              | Referencia al paciente           |
| `Nota Médica`              | Nota redactada por el médico     |
| `Transcripción IA`         | Transcripción generada por IA    |
| `Diagnósticos (CIE-10/11)` | Códigos de diagnóstico           |
| `Tratamientos`             | Tratamientos prescritos          |

### 4.4. Reclamaciones y Facturación (`Claims`)

| Campo                          | Descripción                           |
| :----------------------------- | :------------------------------------ |
| `ID`                           | Identificador único de la reclamación |
| `Cita_ID`                      | Referencia a la cita                  |
| `Código_Procedimiento (CPT)`   | Código de procedimiento médico        |
| `Estado`                       | Enviado, Aprobado, Rechazado          |
| `Motivo de Rechazo`            | Razón del rechazo (si aplica)         |
| `Riesgo de Rechazo (IA score)` | Puntuación de riesgo generada por IA  |

### 4.5. Auditoría y Cumplimiento (`AuditLogs`)

| Campo             | Descripción                                   |
| :---------------- | :-------------------------------------------- |
| `ID`              | Identificador único del registro de auditoría |
| `Usuario_ID`      | Referencia al usuario que realizó la acción   |
| `Acción`          | Acción realizada                              |
| `Sistema_Origen`  | Sistema desde el que se realizó la acción     |
| `Marca de Tiempo` | Fecha y hora de la acción                     |
| `Norma`           | HIPAA o RGPD                                  |

### 4.6. Personal (`Staff`)

| Campo                            | Descripción                                  |
| :------------------------------- | :------------------------------------------- |
| `ID`                             | Identificador único del miembro del personal |
| `Nombre`                         | Nombre completo                              |
| `Rol`                            | Cargo o rol desempeñado                      |
| `Clínica_ID`                     | Referencia a la clínica donde trabaja        |
| `Estado de Licencia FMC`         | Estado de la formación médica continua       |
| `Días de Incapacidad/Vacaciones` | Registro de días de incapacidad y vacaciones |

---

## 5. Casos de Uso e Integraciones con IA

### 5.1. Documentación Clínica con IA

- **Descripción:** Asistencia de PNL/LLMs para resumir consultas médicas y reducir el tiempo administrativo de 35 min/día.
- **Impacto esperado:** Reducción significativa del tiempo dedicado a tareas administrativas por parte del personal clínico (~120 clínicos).
- **Tecnología sugerida:** Procesamiento de Lenguaje Natural (PNL) / Modelos de Lenguaje (LLMs).

### 5.2. Predicción de Inasistencias (No-Shows)

- **Descripción:** Modelo predictivo entrenado con datos de citas para identificar visitas de alto riesgo y activar recordatorios automáticos.
- **Impacto esperado:** Reducción de la tasa de inasistencia del 22%, recuperando potencialmente los $1.8M anuales en pérdidas.
- **Tecnología sugerida:** Modelos de machine learning entrenados con datos históricos de citas.

### 5.3. Sugerencia de Codificación y Auditoría de Facturación

- **Descripción:** Sistema de IA que escanea notas clínicas, sugiere códigos de facturación correctos y detecta errores en reclamaciones antes del envío para reducir la tasa de rechazo del 14%.
- **Impacto esperado:** Reducción de la tasa de rechazo de reclamaciones del 14% al promedio del sector (5-8%).
- **Tecnología sugerida:** Modelos de IA para codificación médica (CPT, CIE-10/11) y detección de anomalías.

### 5.4. Búsqueda Semántica de Cumplimiento (RAG)

- **Descripción:** Asistente RAG para responder dudas sobre normativas HIPAA/RGPD y consolidar logs de auditoría.
- **Impacto esperado:** Reducción del trabajo manual en solicitudes de datos de pacientes (DSAR) y respuesta inmediata a consultas de cumplimiento.
- **Tecnología sugerida:** Retrieval-Augmented Generation (RAG) con base de conocimiento normativo.

---

## 6. Normativas Aplicables

Según la información del briefing de HealthCore, la empresa opera bajo dos marcos normativos:

| Normativa       | Jurisdicción                      |
| :-------------- | :-------------------------------- |
| **HIPAA**       | EE. UU. (Texas, Florida, Georgia) |
| **RGPD (GDPR)** | Reino Unido (Londres, Manchester) |

> **Nota:** Ambas normativas deben cumplirse simultáneamente debido a la operación transfronteriza de HealthCore. Cualquier sistema o herramienta desarrollada debe garantizar el cumplimiento de la normativa correspondiente según la jurisdicción del paciente. Esta nota es una consecuencia lógica de la información disponible, no un dato textual del briefing.

---

## 7. Indicadores Clave del Negocio

Cifras extraídas directamente del briefing de HealthCore:

| Indicador                                  | Valor         |
| :----------------------------------------- | :------------ |
| Tasa de inasistencia a citas               | 22%           |
| Pérdidas anuales estimadas por ausencias   | $1.8M USD     |
| Tasa de rechazo de reclamaciones (EE. UU.) | 14%           |
| Promedio del sector en reclamaciones       | 5-8%          |
| Tiempo administrativo por clínico/día      | 35 minutos    |
| Personal clínico afectado                  | ~120 personas |
| Tiempo de contratación clínica             | 47 días       |
| Visibilidad ejecutiva en tiempo real       | Ninguna       |

> **Nota:** No se incluyen objetivos ni metas porque el briefing original no los define. Las métricas de éxito del proyecto deberán definirse en fases posteriores.

---

## 8. Stack Tecnológico

> ⚠️ **Pendiente de confirmar.** El briefing de HealthCore no especifica tecnologías concretas. Lo que existe actualmente en el repositorio es la plantilla base de 4Geeks Academy, que provee el esqueleto del proyecto. Las tecnologías concretas deberán decidirse durante la fase de planificación técnica.

### Tecnologías confirmadas por el repositorio

| Componente                | Tecnología                            | Confirmado por                    |
| :------------------------ | :------------------------------------ | :-------------------------------- |
| **Entorno de desarrollo** | Python 3.12, Node.js 22, Ubuntu 24.04 | `.devcontainer/devcontainer.json` |
| **Contenedores**          | Docker                                | `.devcontainer/devcontainer.json` |
| **Tipos compartidos**     | TypeScript (`@repo/shared-types`)     | `packages/shared/package.json`    |

### Pendientes de decisión técnica

| Capa                     | Estado      |
| :----------------------- | :---------- |
| Frontend (UIs)           | Por definir |
| Backend (API)            | Por definir |
| Framework de agentes     | Por definir |
| Workflows/Automatización | Por definir |
| Base de datos            | Por definir |
| Infraestructura Cloud    | Por definir |

> **Nota:** El README de la plantilla (`README.md`) sugiere orientativamente FastAPI para servicios y n8n para workflows, pero no son decisiones vinculantes para HealthCore. Se evaluarán y confirmarán durante el desarrollo del proyecto.

---

> **Nota:** Este documento es la fuente única de verdad para todo el proyecto. Todos los agentes, servicios, interfaces y automatizaciones deben basarse en la información aquí contenida. No modificar sin validación del equipo.
