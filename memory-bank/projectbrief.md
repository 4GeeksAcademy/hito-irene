# Project Brief — HealthCore

> **Proyecto:** AI-driven Engineering — 4Geeks Academy
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)
> **Documento:** Project Brief / Banco de Memoria
> **Última actualización:** 2026-12-15

---

## 1. Identidad y Actividad de HealthCore

- **Nombre:** HealthCore
- **Sector:** Servicios de Salud Ambulatoria
- **Fundación:** 2011
- **Alcance geográfico:** 12 clínicas en total
  - **9 clínicas en EE. UU.:** Texas, Florida, Georgia
  - **3 clínicas en Reino Unido:** Londres, Manchester
- **Tamaño:** ~200 empleados
- **Ingresos anuales:** ~$28M USD
- **Tipo de operación:** Atención médica ambulatoria con operación transfronteriza entre EE. UU. y Reino Unido.

---

## 2. Problemas Principales de la Empresa

1. **Sistemas HCE fragmentados:** Los sistemas de historias clínicas electrónicas (HCE) de EE. UU. y Reino Unido no se comunican entre sí, lo que impide la portabilidad de los historiales de los pacientes.
2. **Alta tasa de inasistencia a citas:** 22% de las citas resultan en "no-show", lo que representa ~$1.8M USD en pérdidas anuales.
3. **Alta tasa de rechazo de facturación:** 14% de las reclamaciones de facturación en EE. UU. son rechazadas (el doble del promedio del sector, que es 5-8%).
4. **Carga administrativa excesiva:** 35 minutos diarios por clínico perdidos en tareas administrativas y papeleo manual.
5. **Cumplimiento normativo manual:** Las solicitudes de datos de pacientes (DSAR) y la gestión de auditorías requieren trabajo manual intensivo bajo HIPAA y RGPD.
6. **Sin visibilidad ejecutiva en tiempo real:** Los reportes semanales son inconsistentes, manuales y están desfasados por días. La CEO no puede responder métricas básicas sin llamar por teléfono a las clínicas.
7. **Procesos de RR. HH. lentos:** La contratación clínica toma 47 días y el seguimiento de la formación médica continua (FMC) se lleva en hojas de cálculo.
8. **Falta de telemetría y alertas:** El departamento de Tecnología no tiene una capa de datos unificada, telemetría ni alertas centralizadas. Los fallos se detectan solo cuando las clínicas llaman por teléfono.

---

## 3. Objetivos de HealthCore Digital

El objetivo del sistema **HealthCore Digital** es desarrollar una capa unificada de datos (API central), herramientas automatizadas e inteligencia artificial para:

- Optimizar la documentación clínica.
- Predecir ausencias a citas (no-shows).
- Mejorar el ciclo de facturación.
- Supervisar el cumplimiento normativo (HIPAA / RGPD).
- Dotar a la dirección ejecutiva de un panel de control unificado en tiempo real.

---

## 4. Departamentos y Responsables

| Departamento                          | Líder / Responsable                 | Problemática Clave                                                                                                                                                                    |
| :------------------------------------ | :---------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Operaciones Clínicas**              | Dr. Marcus Reid (~120 clínicos)     | Sistemas de HCE incompatibles entre EE. UU. y Reino Unido. 35 min/día perdidos en papeleo manual. Falta de portabilidad del historial.                                                |
| **Experiencia y Acceso del Paciente** | Priya Nair (Londres)                | Sin reservas en línea unificadas. Tasa de inasistencia del 22% ($1.8M anuales perdidos). Falta de recordatorios o seguimientos proactivos.                                            |
| **Ciclo de Ingresos y Facturación**   | Tom Callahan                        | Tasa de rechazo de reclamaciones del 14% en EE. UU. (promedio del sector 5-8%). Prácticas de codificación inconsistentes. Gestión separada de facturación NHS/privada en Reino Unido. |
| **Cumplimiento y Gobernanza**         | Claire Whitfield                    | Operación bajo HIPAA (EE. UU.) y RGPD (Reino Unido). Registros de auditoría y acceso dispersos. DSAR requiere trabajo manual intensivo.                                               |
| **Personas y Fuerza Laboral**         | Diane Foster                        | Contratación clínica lenta (47 días). Seguimiento de FMC en hojas de cálculo manuales.                                                                                                |
| **Tecnología**                        | James Osei (Director de TI, Austin) | Mosaico de sistemas heredados sin capa de datos unificada, telemetría ni alertas centralizadas. Fallos detectados solo cuando las clínicas llaman.                                    |
| **Liderazgo Ejecutivo**               | Dra. Sandra Okonkwo (CEO)           | Sin visión en tiempo real del negocio. Reportes semanales inconsistentes, manuales y desfasados. No puede responder métricas básicas sin llamar.                                      |

---

## 5. Principales Usuarios y sus Necesidades

### Liderazgo Ejecutivo

| Usuario                 | Cargo | Necesidad Principal                                                                                                                   |
| :---------------------- | :---- | :------------------------------------------------------------------------------------------------------------------------------------ |
| **Dra. Sandra Okonkwo** | CEO   | Panel ejecutivo unificado en tiempo real con reportes automáticos semanales y asistencia en lenguaje natural para toma de decisiones. |

### Dirección por Departamento

| Usuario              | Cargo                               | Necesidad Principal                                                                                                             |
| :------------------- | :---------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Dr. Marcus Reid**  | Director de Operaciones Clínicas    | API unificada de HCE, asistencia de IA para notas clínicas, panel de flujo de pacientes.                                        |
| **Priya Nair**       | Gerente de Experiencia del Paciente | Plataforma de reservas unificada, recordatorios multicanal (SMS/Email/App), modelos predictivos de ausencias.                   |
| **Tom Callahan**     | Gerente de Facturación              | Revisión de reclamaciones asistida por IA, sugerencia automática de códigos médicos, analítica de denegaciones.                 |
| **Claire Whitfield** | Gerente de Cumplimiento             | Panel centralizado de cumplimiento (HIPAA/RGPD), logs de auditoría unificados, automatización de DSAR.                          |
| **Diane Foster**     | Gerente de RR. HH.                  | Portal de empleados, seguimiento automatizado de FMC/licencias, chatbot de preguntas frecuentes.                                |
| **James Osei**       | Director de TI (CTO)                | API central de HealthCore, monitoreo en tiempo real, pipeline de datos, documentación técnica indexada para búsqueda semántica. |

---

## 6. Casos de Uso de Inteligencia Artificial

### 6.1. Documentación Clínica con IA

- **Descripción:** Asistencia de PNL/LLMs para resumir consultas médicas.
- **Objetivo:** Reducir el tiempo administrativo de 35 min/día por clínico (~120 clínicos afectados).
- **Tecnología sugerida:** Procesamiento de Lenguaje Natural (PNL) / Modelos de Lenguaje (LLMs).

### 6.2. Predicción de Inasistencias (No-Shows)

- **Descripción:** Modelo predictivo entrenado con datos históricos de citas para identificar visitas de alto riesgo.
- **Objetivo:** Activar recordatorios automáticos y reducir la tasa de inasistencia del 22%.
- **Impacto económico potencial:** Recuperar ~$1.8M USD anuales en pérdidas.
- **Tecnología sugerida:** Modelos de machine learning.

### 6.3. Sugerencia de Codificación y Auditoría de Facturación

- **Descripción:** Sistema de IA que escanea notas clínicas, sugiere códigos de facturación correctos y detecta errores antes del envío.
- **Objetivo:** Reducir la tasa de rechazo de reclamaciones del 14% al promedio del sector (5-8%).
- **Tecnología sugerida:** Modelos de IA para codificación médica (CPT, CIE-10/11) y detección de anomalías.

### 6.4. Búsqueda Semántica de Cumplimiento (RAG)

- **Descripción:** Asistente RAG para responder dudas sobre normativas HIPAA/RGPD y consolidar logs de auditoría.
- **Objetivo:** Reducir el trabajo manual en solicitudes de datos de pacientes (DSAR) y proporcionar respuesta inmediata a consultas de cumplimiento.
- **Tecnología sugerida:** Retrieval-Augmented Generation (RAG) con base de conocimiento normativo.

---

## 7. Entidades Principales del Sistema

### 7.1. Pacientes (`Patients`)

| Campo                        | Tipo / Descripción                          |
| :--------------------------- | :------------------------------------------ |
| `ID`                         | Identificador único del paciente            |
| `Nombre`                     | Nombre completo                             |
| `Fecha de Nacimiento`        | Fecha de nacimiento                         |
| `Contacto`                   | Teléfono, email                             |
| `Jurisdicción`               | US o UK                                     |
| `Historial`                  | Historial clínico                           |
| `Consentimientos HIPAA/RGPD` | Registro de consentimientos según normativa |

### 7.2. Citas (`Appointments`)

| Campo                               | Tipo / Descripción                   |
| :---------------------------------- | :----------------------------------- |
| `ID`                                | Identificador único de la cita       |
| `Paciente_ID`                       | Referencia al paciente               |
| `Clínica_ID`                        | Referencia a la clínica              |
| `Médico_ID`                         | Referencia al médico                 |
| `Fecha/Hora`                        | Fecha y hora de la cita              |
| `Estado`                            | Confirmada, Cancelada, No-show       |
| `Riesgo de Inasistencia (IA score)` | Puntuación de riesgo generada por IA |

### 7.3. Historial Clínico (`ClinicalRecords`)

| Campo                      | Tipo / Descripción               |
| :------------------------- | :------------------------------- |
| `ID`                       | Identificador único del registro |
| `Paciente_ID`              | Referencia al paciente           |
| `Nota Médica`              | Nota redactada por el médico     |
| `Transcripción IA`         | Transcripción generada por IA    |
| `Diagnósticos (CIE-10/11)` | Códigos de diagnóstico           |
| `Tratamientos`             | Tratamientos prescritos          |

### 7.4. Reclamaciones y Facturación (`Claims`)

| Campo                          | Tipo / Descripción                    |
| :----------------------------- | :------------------------------------ |
| `ID`                           | Identificador único de la reclamación |
| `Cita_ID`                      | Referencia a la cita                  |
| `Código_Procedimiento (CPT)`   | Código de procedimiento médico        |
| `Estado`                       | Enviado, Aprobado, Rechazado          |
| `Motivo de Rechazo`            | Razón del rechazo (si aplica)         |
| `Riesgo de Rechazo (IA score)` | Puntuación de riesgo generada por IA  |

### 7.5. Auditoría y Cumplimiento (`AuditLogs`)

| Campo             | Tipo / Descripción                            |
| :---------------- | :-------------------------------------------- |
| `ID`              | Identificador único del registro de auditoría |
| `Usuario_ID`      | Referencia al usuario que realizó la acción   |
| `Acción`          | Acción realizada                              |
| `Sistema_Origen`  | Sistema desde el que se realizó la acción     |
| `Marca de Tiempo` | Fecha y hora de la acción                     |
| `Norma`           | HIPAA o RGPD                                  |

### 7.6. Personal (`Staff`)

| Campo                            | Tipo / Descripción                           |
| :------------------------------- | :------------------------------------------- |
| `ID`                             | Identificador único del miembro del personal |
| `Nombre`                         | Nombre completo                              |
| `Rol`                            | Cargo o rol desempeñado                      |
| `Clínica_ID`                     | Referencia a la clínica donde trabaja        |
| `Estado de Licencia FMC`         | Estado de la formación médica continua       |
| `Días de Incapacidad/Vacaciones` | Registro de días de incapacidad y vacaciones |

---

## 8. Cifras Clave del Negocio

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

---

## 9. Fuente del Documento

Este documento se ha elaborado a partir de:

- **`BRIEFING.md`** (archivo oficial en la raíz del repositorio), que a su vez extrae su contenido de `CONTEXT.es.md`.
- **`company-choice.md`**, que documenta la selección de HealthCore como empresa del proyecto y la preferencia por el caso de uso de auditoría de codificación médica.

> **Nota:** Ninguna de las cifras, nombres o datos aquí contenidos han sido inventados. Todo proviene del briefing oficial de HealthCore.
