/* =========================================================
   TechFluent: comportamiento común
   ========================================================= */

// Vídeo del VSL: ruta a un mp4 local (ej. 'assets/vsl.mp4') o URL de YouTube/Vimeo.
// Mientras esté vacío se muestra la imagen con "Vídeo próximamente".
const VIDEO_SRC = '';

/* ---------- Menú móvil ---------- */
function initMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Escape cierra el menú y devuelve el foco al botón
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Al elegir un enlace se cierra el menú
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
}

/* ---------- Pestañas de código ---------- */
function initTabs() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  if (tabs.length === 0) return;

  function select(tab) {
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
    });
  });

  select(tabs[0]);
}

/* ---------- Vídeo ---------- */

// Devuelve la URL para incrustar YouTube o Vimeo, o null si es un archivo local
function getEmbedUrl(src) {
  const youtube = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  if (youtube) return 'https://www.youtube-nocookie.com/embed/' + youtube[1] + '?autoplay=1';
  // Vimeo: los vídeos ocultos llevan además un código después del número
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+)|\?h=(\w+))?/);
  if (vimeo) {
    const hash = vimeo[2] || vimeo[3];
    return 'https://player.vimeo.com/video/' + vimeo[1] + '?autoplay=1' + (hash ? '&h=' + hash : '');
  }
  return null;
}

function createPlayer(src) {
  const embedUrl = getEmbedUrl(src);
  if (embedUrl) {
    const frame = document.createElement('iframe');
    frame.src = embedUrl;
    frame.title = 'Vídeo de presentación de TechFluent';
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    return frame;
  }
  const video = document.createElement('video');
  video.src = src;
  video.controls = true;
  video.playsInline = true;
  video.autoplay = true; // solo se crea después de un clic
  return video;
}

function initVideo() {
  const box = document.querySelector('.video-frame');
  if (!box || !VIDEO_SRC) return;

  box.querySelector('.video-label').remove();

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'video-play';
  button.setAttribute('aria-label', 'Reproducir el vídeo');
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  button.addEventListener('click', () => {
    const player = createPlayer(VIDEO_SRC);
    box.replaceChildren(player);
    player.tabIndex = 0;
    player.focus();
  });
  box.appendChild(button);
}

initMenu();
initTabs();
initVideo();
