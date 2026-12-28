/* ============================================================
 * validation.js — HealthCore Appointment Form Validation
 * 
 * Handles:
 * - Client-side form validation
 * - Dynamic clinic dropdown based on jurisdiction
 * - HIPAA / GDPR consent display
 * - Error summary display
 * - Success confirmation
 * ============================================================ */

(function () {
  'use strict';

  // ---- CLINIC DATA (based on BRIEFING.md §1) ----
  // 9 clinics in US (Texas, Florida, Georgia) — 3 each
  // 3 clinics in UK (London, Manchester) — 2 + 1
  const CLINICS = {
    US: [
      { id: 'us-tx-01', label: 'Clínica 01 — Texas (ubicación pendiente de confirmar)' },
      { id: 'us-tx-02', label: 'Clínica 02 — Texas (ubicación pendiente de confirmar)' },
      { id: 'us-tx-03', label: 'Clínica 03 — Texas (ubicación pendiente de confirmar)' },
      { id: 'us-fl-04', label: 'Clínica 04 — Florida (ubicación pendiente de confirmar)' },
      { id: 'us-fl-05', label: 'Clínica 05 — Florida (ubicación pendiente de confirmar)' },
      { id: 'us-fl-06', label: 'Clínica 06 — Florida (ubicación pendiente de confirmar)' },
      { id: 'us-ga-07', label: 'Clínica 07 — Georgia (ubicación pendiente de confirmar)' },
      { id: 'us-ga-08', label: 'Clínica 08 — Georgia (ubicación pendiente de confirmar)' },
      { id: 'us-ga-09', label: 'Clínica 09 — Georgia (ubicación pendiente de confirmar)' },
    ],
    UK: [
      { id: 'uk-ldn-10', label: 'Clínica 10 — Londres (ubicación pendiente de confirmar)' },
      { id: 'uk-ldn-11', label: 'Clínica 11 — Londres (ubicación pendiente de confirmar)' },
      { id: 'uk-man-12', label: 'Clínica 12 — Mánchester (ubicación pendiente de confirmar)' },
    ],
  };

  // ---- DOM REFERENCES ----
  const form = document.getElementById('appointmentForm');
  const jurisdictionSelect = document.getElementById('jurisdiction');
  const clinicSelect = document.getElementById('clinic');
  const consentCheckbox = document.getElementById('consent');
  const consentLabel = document.getElementById('consentLabel');
  const hipaaConsent = document.getElementById('hipaaConsent');
  const gdprConsent = document.getElementById('gdprConsent');
  const formErrors = document.getElementById('formErrors');
  const errorList = document.getElementById('errorList');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  const fields = {
    fullName: document.getElementById('fullName'),
    dob: document.getElementById('dob'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    jurisdiction: jurisdictionSelect,
    clinic: clinicSelect,
    appointmentDate: document.getElementById('appointmentDate'),
    reason: document.getElementById('reason'),
    consent: consentCheckbox,
  };

  // ==========================================================
  // 1. JURISDICTION HANDLER — Load clinics & update consent
  // ==========================================================
  function handleJurisdictionChange() {
    const jurisdiction = jurisdictionSelect.value;

    // Reset clinic select
    clinicSelect.innerHTML = '';
    clinicSelect.disabled = true;

    // Hide both consent notices
    hipaaConsent.classList.add('hidden');
    gdprConsent.classList.add('hidden');

    if (!jurisdiction) {
      clinicSelect.innerHTML = '<option value="">— Primero seleccione una jurisdicción —</option>';
      resetConsentLabel();
      return;
    }

    // Load clinics for selected jurisdiction
    const clinics = CLINICS[jurisdiction];
    clinicSelect.disabled = false;

    clinicSelect.innerHTML = '<option value="">— Seleccione una clínica —</option>';
    clinics.forEach(function (clinic) {
      const option = document.createElement('option');
      option.value = clinic.id;
      option.textContent = clinic.label;
      clinicSelect.appendChild(option);
    });

    // Show appropriate consent notice
    if (jurisdiction === 'US') {
      hipaaConsent.classList.remove('hidden');
      updateConsentLabel('HIPAA');
    } else if (jurisdiction === 'UK') {
      gdprConsent.classList.remove('hidden');
      updateConsentLabel('RGPD');
    }
  }

  function updateConsentLabel(normative) {
    if (consentLabel) {
      consentLabel.textContent =
        'He leído y acepto las condiciones de privacidad y el tratamiento de mis datos personales ' +
        'y de salud conforme a la normativa ' +
        normative +
        ' aplicable. *';
    }
  }

  function resetConsentLabel() {
    if (consentLabel) {
      consentLabel.textContent =
        'He leído y acepto las condiciones de privacidad y el tratamiento de mis datos personales ' +
        'y de salud conforme a la normativa aplicable. *';
    }
  }

  // ==========================================================
  // 2. VALIDATION RULES
  // ==========================================================
  function validateForm() {
    const errors = [];

    // Helper: add error if condition is met
    function check(condition, message) {
      if (condition) {
        errors.push(message);
      }
    }

    // --- fullName ---
    const nameVal = (fields.fullName.value || '').trim();
    check(!nameVal, 'El nombre completo es obligatorio.');
    check(nameVal && nameVal.length < 2, 'El nombre debe tener al menos 2 caracteres.');
    check(nameVal.length > 100, 'El nombre no puede exceder los 100 caracteres.');

    // --- dob ---
    const dobVal = fields.dob.value;
    check(!dobVal, 'La fecha de nacimiento es obligatoria.');
    if (dobVal) {
      const dobDate = new Date(dobVal + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      check(dobDate >= today, 'La fecha de nacimiento no puede ser hoy ni futura.');
      check(dobDate.getFullYear() < 1900, 'La fecha de nacimiento no es válida.');
    }

    // --- email ---
    const emailVal = (fields.email.value || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    check(!emailVal, 'El correo electrónico es obligatorio.');
    check(emailVal && !emailRegex.test(emailVal), 'Introduzca un correo electrónico válido (ej: nombre@dominio.com).');

    // --- phone ---
    const phoneVal = (fields.phone.value || '').trim();
    // Allow international formats: +1..., +44..., (123)..., 123-...
    const phoneRegex = /^[\+\d][\d\s\-\(\)\.]{6,20}$/;
    check(!phoneVal, 'El teléfono es obligatorio.');
    check(phoneVal && !phoneRegex.test(phoneVal), 'Introduzca un número de teléfono válido con código de país (ej: +1 555 123 4567).');

    // --- jurisdiction ---
    const jurVal = fields.jurisdiction.value;
    check(!jurVal, 'Debe seleccionar una jurisdicción (EE. UU. o Reino Unido).');

    // --- clinic ---
    const clinicVal = fields.clinic.value;
    check(!clinicVal, 'Debe seleccionar una clínica.');

    // --- appointmentDate ---
    const dateVal = fields.appointmentDate.value;
    check(!dateVal, 'La fecha de la cita es obligatoria.');
    if (dateVal) {
      const apptDate = new Date(dateVal + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      check(apptDate < today, 'La fecha de la cita no puede estar en el pasado.');
    }

    // --- reason ---
    const reasonVal = (fields.reason.value || '').trim();
    check(!reasonVal, 'El motivo de la consulta es obligatorio.');
    check(reasonVal && reasonVal.length < 10, 'El motivo debe tener al menos 10 caracteres.');
    check(reasonVal.length > 500, 'El motivo no puede exceder los 500 caracteres.');

    // --- consent ---
    check(!fields.consent.checked, 'Debe aceptar las condiciones de privacidad y consentimiento.');

    return errors;
  }

  // ==========================================================
  // 3. DISPLAY ERRORS
  // ==========================================================
  function displayErrors(errors) {
    // Hide success if visible
    formSuccess.classList.add('hidden');

    if (errors.length === 0) {
      formErrors.classList.add('hidden');
      errorList.innerHTML = '';
      return;
    }

    formErrors.classList.remove('hidden');
    errorList.innerHTML = '';

    errors.forEach(function (msg) {
      const li = document.createElement('li');
      li.textContent = msg;
      errorList.appendChild(li);
    });

    // Scroll to errors
    formErrors.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ==========================================================
  // 4. SHOW SUCCESS
  // ==========================================================
  function showSuccess() {
    formErrors.classList.add('hidden');
    errorList.innerHTML = '';
    formSuccess.classList.remove('hidden');
    form.reset();

    // Reset clinic and consent state
    clinicSelect.innerHTML = '<option value="">— Primero seleccione una jurisdicción —</option>';
    clinicSelect.disabled = true;
    hipaaConsent.classList.add('hidden');
    gdprConsent.classList.add('hidden');
    resetConsentLabel();

    // Scroll to success message
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ==========================================================
  // 5. FORM SUBMIT HANDLER
  // ==========================================================
  function handleSubmit(event) {
    event.preventDefault();

    const errors = validateForm();
    displayErrors(errors);

    if (errors.length === 0) {
      showSuccess();
    }
  }

  // ==========================================================
  // 6. INIT — Attach event listeners
  // ==========================================================
  function init() {
    // Jurisdiction change → load clinics + consent
    jurisdictionSelect.addEventListener('change', handleJurisdictionChange);

    // Form submission
    form.addEventListener('submit', handleSubmit);

    // Real-time validation styling on blur
    Object.values(fields).forEach(function (field) {
      if (field && field.tagName !== 'SELECT' && field.type !== 'checkbox') {
        field.addEventListener('blur', function () {
          // We just clean red borders on blur as they type
          field.classList.remove('border-red-400', 'bg-red-50');
          field.classList.add('border-gray-300');
        });
      }
    });

    // Hide errors when user starts interacting again
    form.addEventListener('input', function () {
      formErrors.classList.add('hidden');
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();