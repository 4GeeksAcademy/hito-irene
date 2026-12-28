# HealthCore — Sitio Web Público

> **Hito 1:** Sitio web público de HealthCore  
> **Proyecto:** AI-driven Engineering — 4Geeks Academy  
> **Empresa:** HealthCore (Servicios de Salud Ambulatoria)

---

## 📋 Descripción

Sitio web público de HealthCore, una red de servicios de salud ambulatoria con 12 clínicas
distribuidas entre EE. UU. (Texas, Florida, Georgia) y el Reino Unido (Londres, Manchester).

El sitio web presenta información corporativa de HealthCore y ofrece un formulario de
solicitud de cita en línea con validación del lado del cliente.

---

## 📁 Estructura de archivos

```
uis/website/
├── index.html         # Landing page corporativa
├── application.html   # Formulario de solicitud de cita
├── validation.js      # Validaciones JavaScript del formulario
└── README.md          # Este archivo
```

---

## 🛠️ Tecnologías utilizadas

| Tecnología             | Uso                                                                              | Versión / Fuente |
| ---------------------- | -------------------------------------------------------------------------------- | ---------------- |
| **HTML5**              | Estructura semántica de las páginas                                              | Estándar         |
| **Tailwind CSS**       | Estilos y diseño responsive                                                      | CDN (play CDN)   |
| **JavaScript vanilla** | Validaciones y lógica del formulario                                             | ES6+             |
| **HTML5 Semántico**    | Etiquetas `<header>`, `<nav>`, `<section>`, `<footer>`, `<fieldset>`, `<legend>` | Estándar         |

---

## 🧩 Páginas

### `index.html` — Landing page

Secciones:

1. **Hero / presentación** — Título, subtítulo, enlaces a formulario
2. **Sobre HealthCore** — Misión, innovación y alcance global
3. **HealthCore en cifras** — Métricas clave del negocio (basadas en BRIEFING.md §7)
4. **Nuestras Clínicas** — Listado de las 12 clínicas agrupadas por jurisdicción y ubicación
5. **HealthCore Digital** — Los 4 casos de uso de IA del proyecto
6. **Liderazgo Ejecutivo** — CEO (Dra. Sandra Okonkwo) y CTO (James Osei)
7. **CTA / Footer** — Llamada a la acción y cumplimiento normativo

### `application.html` — Formulario de solicitud de cita

Campos del formulario (basados en las entidades `Patients` y `Appointments` del BRIEFING.md §4):

| Campo               | Tipo              | Validación                                  |
| ------------------- | ----------------- | ------------------------------------------- |
| Nombre completo     | Texto             | Requerido, 2-100 caracteres                 |
| Fecha de nacimiento | Fecha             | Requerida, no futura                        |
| Correo electrónico  | Email             | Requerido, formato válido                   |
| Teléfono            | Tel               | Requerido, con código de país               |
| Jurisdicción        | Select (US/UK)    | Requerido                                   |
| Clínica preferida   | Select (dinámico) | Requerido, cargado según jurisdicción       |
| Fecha de cita       | Fecha             | Requerida, no pasada                        |
| Motivo de consulta  | TextArea          | Requerido, 10-500 caracteres                |
| Consentimiento      | Checkbox          | Requerido (HIPAA o RGPD según jurisdicción) |

---

## ✅ Validaciones (`validation.js`)

El archivo `validation.js` implementa:

1. **Validación de todos los campos** — Según las reglas definidas en BRIEFING.md
2. **Selector dinámico de clínicas** — Al cambiar la jurisdicción (US/UK), se cargan las clínicas correspondientes:
   - **US:** 9 clínicas (3 en Texas, 3 en Florida, 3 en Georgia)
   - **UK:** 3 clínicas (2 en Londres, 1 en Mánchester)
3. **Consentimiento dinámico** — Muestra el aviso de HIPAA (EE. UU.) o RGPD (Reino Unido) según la jurisdicción seleccionada
4. **Resumen de errores** — Todos los errores se muestran agrupados al inicio del formulario
5. **Mensaje de éxito** — Al enviar correctamente, se muestra confirmación y se resetea el formulario

> **Nota:** Las ubicaciones concretas de las clínicas están pendientes de confirmar. Se usan etiquetas provisionales ("Clínica 01 — Texas", etc.).

---

## 🚀 Cómo ejecutar

Este sitio es completamente estático. Puedes abrirlo directamente en el navegador:

```bash
# Desde la raíz del repositorio
open uis/website/index.html
# O simplemente abre el archivo en tu navegador
```

No requiere servidor web ni dependencias adicionales (Tailwind se carga vía CDN).

---

## 🔗 Integración con el monorepo

- Los tipos compartidos de las entidades (`Patients`, `Appointments`) se definen en `packages/shared/types/index.ts`
- El sitio web público es el frontend de cara al paciente del sistema HealthCore Digital
- Los datos enviados por el formulario serán procesados por la futura API en `services/`

---

## 📄 Fuentes

- [BRIEFING.md](../../BRIEFING.md) — Documento fuente de verdad de HealthCore
- [CONTEXT.es.md](../../CONTEXT.es.md) — Contexto original de HealthCore en español
- [memory-bank/projectbrief.md](../../memory-bank/projectbrief.md) — Project brief
- [memory-bank/techContext.md](../../memory-bank/techContext.md) — Contexto tecnológico
- [uis/README.md](../README.md) — Documentación de la carpeta uis
