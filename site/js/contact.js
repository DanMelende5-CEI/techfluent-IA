/* =========================================================
   TechFluent: formulario de contacto (solo reserva.html)
   ========================================================= */

// Servicio que reenvía el mensaje por email (FormSubmit).
// El primer envío dispara un email de confirmación. Antes de publicar hay que
// cambiar la dirección de email por el código aleatorio que llega en ese correo.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/ae4b3e604da33f43960cf414bc6f6dde';

const FORM_TIMEOUT = 120000; // milisegundos; FormSubmit puede tardar en responder

function initContactForm() {
  const form = document.getElementById('form-contacto');
  if (!form) return;

  const button = form.querySelector('button[type="submit"]');
  const statusBox = document.getElementById('form-status');
  const fields = ['nombre', 'email', 'rol', 'mensaje', 'privacidad'].map((id) => document.getElementById(id));
  let sending = false;

  // Devuelve el texto del error, o '' si el campo está bien
  function getError(field) {
    if (field.type === 'checkbox') return field.checked ? '' : 'Tienes que aceptar la política de privacidad.';
    const value = field.value.trim();
    if (field.id === 'nombre' && !value) return 'Escribe tu nombre.';
    if (field.id === 'email' && !value) return 'Escribe tu email.';
    if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Revisa el email, por ejemplo nombre@dominio.com.';
    if (field.id === 'rol' && !value) return 'Elige tu rol.';
    if (field.id === 'mensaje' && !value) return 'Escribe tu mensaje.';
    return '';
  }

  function showError(field, message) {
    document.getElementById('error-' + field.id).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  // Muestra el estado del envío. Con withWhatsApp añade el enlace alternativo
  function showStatus(message, type, withWhatsApp) {
    statusBox.className = 'form-status' + (type ? ' form-status--' + type : '');
    statusBox.textContent = message;
    if (withWhatsApp) {
      const link = document.createElement('a');
      link.href = 'https://wa.me/34685420964';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Escribir por WhatsApp (se abre en una pestaña nueva)';
      statusBox.append(' ', link);
    }
  }

  // Envía los datos y lanza un error si algo falla
  async function send(data) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FORM_TIMEOUT);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error('Envío rechazado');
    } finally {
      clearTimeout(timer);
    }
  }

  // El error desaparece en cuanto se corrige el campo
  fields.forEach((field) => {
    const update = () => {
      if (field.hasAttribute('aria-invalid')) showError(field, getError(field));
    };
    field.addEventListener('input', update);
    field.addEventListener('change', update);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    showStatus('', '');

    let firstInvalid = null;
    fields.forEach((field) => {
      const message = getError(field);
      showError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    if (!FORM_ENDPOINT) {
      showStatus('El formulario todavía no está configurado.', 'error', true);
      return;
    }

    const data = {
      nombre: form.elements.nombre.value.trim(),
      email: form.elements.email.value.trim(),
      rol: form.elements.rol.value,
      mensaje: form.elements.mensaje.value.trim(),
      _honey: form.elements._honey.value,
      _subject: 'Nuevo mensaje desde la web de TechFluent',
      _template: 'table'
    };

    sending = true;
    button.disabled = true;
    button.textContent = 'Enviando...';
    showStatus('Enviando tu mensaje. Puede tardar hasta dos minutos: no cierres la página.', '');

    try {
      await send(data);
      form.reset();
      showStatus('Mensaje enviado. Gracias por escribir.', 'ok');
    } catch (error) {
      // Si se agotó el tiempo, el mensaje pudo llegar: no se puede afirmar que falló
      if (error.name === 'AbortError') {
        showStatus('El envío está tardando demasiado y no sabemos si ha llegado. Tu texto sigue aquí. Para asegurarte, usa WhatsApp.', 'error', true);
        return;
      }
      showStatus('No se pudo enviar el mensaje. Tu texto sigue aquí: inténtalo de nuevo o usa WhatsApp.', 'error', true);
    } finally {
      sending = false;
      button.disabled = false;
      button.textContent = 'Enviar mensaje';
    }
  });

  button.disabled = false;
}

initContactForm();
