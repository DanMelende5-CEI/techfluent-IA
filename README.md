# TechFluent

Sitio web de TechFluent, la mentoría de inglés 1 a 1 de Daniel Meléndez para profesionales tech. Es un embudo VSL: el visitante ve un vídeo, resuelve sus dudas y reserva un diagnóstico gratuito de 30 minutos.

Es una versión nueva de [danielmelendezcei.com](https://danielmelendezcei.com/), hecha sin WordPress.

> **Proyecto hecho con IA.** El código, los textos y la documentación se crearon con Claude, de Anthropic, a partir de las indicaciones, las decisiones y la revisión de Daniel Meléndez. No son de la IA la foto, la biografía (solo se corrigieron pequeños fallos de lengua), el logo ni los testimonios.

## Estado

En desarrollo y sin publicar. Las cinco páginas están construidas; lo que falta está en [Antes de publicar](#antes-de-publicar).

## Tecnología

Solo HTML, CSS y JavaScript, sin frameworks, librerías ni proceso de compilación.

- **Fuente:** JetBrains Mono, incluida en el proyecto.
- **Reservas:** Google Calendar.
- **Formulario de contacto:** [FormSubmit](https://formsubmit.co/), que reenvía los mensajes por email sin necesidad de servidor propio.



## Estructura

```text
.
├── README.md
├── .gitignore
└── site/
    ├── index.html          Landing: vídeo, problema, metodología y teacher
    ├── resultados.html     Testimonios, antes y después, clase de muestra
    ├── reserva.html        Reserva, preguntas frecuentes y contacto
    ├── gracias.html        Página de gracias y cómo prepararse
    ├── privacidad.html     Política de privacidad
    ├── css/
    │   └── styles.css      Todos los estilos; colores y tamaños en variables
    ├── js/
    │   ├── main.js         Menú, pestañas de código y vídeo
    │   └── contact.js      Validación y envío del formulario
    └── assets/
        ├── daniel-melendez.webp
        ├── techfluent-logo.svg
        ├── techfluent-icon.svg     Favicon
        ├── fonts/                  JetBrains Mono
        └── icons/                  LinkedIn y WhatsApp
```

La cabecera y el pie se repiten en los cinco HTML: si cambias uno, cambia los cinco.

Los mockups, las imágenes originales, el brief y la memoria de la IA no los usa la página, así que `.gitignore` los deja fuera del repositorio.

## Qué se hizo

1. **Análisis.** Se revisaron el sitio actual y los mockups para conservar el estilo y corregir fallos, como un enlace que llevaba a una página inexistente.
2. **Brief.** Se definieron las cuatro páginas, la sección del teacher y una metodología basada en el Marco Común Europeo de Referencia (MCER).
3. **Construcción.** Se programaron las cuatro páginas con aspecto de editor de código. Se quitaron cifras y promesas del sitio anterior que no tenían fuente.
4. **Accesibilidad y diseño.** Se mejoraron el contraste, los tamaños de texto y las zonas de clic. Se añadieron el logo nuevo, JetBrains Mono en todo el sitio y un color por nivel del MCER.
5. **Pruebas.** Se comprobaron el contraste (nivel AA de las WCAG) y la adaptación de 320 a 1280px. Los mensajes del formulario se probaron con envíos simulados.

Sin probar todavía: un envío real del formulario, la reproducción de un vídeo, los lectores de pantalla y otros navegadores, como Firefox.

### Cómo se repartió el trabajo la IA

| Modelo | Tarea |
|---|---|
| Claude Opus | Planificar, decidir, revisar y probar |
| Claude Haiku | Leer páginas web y documentos |
| Claude Sonnet | Escribir la mayor parte del código |

## Configuración

| Qué | Dónde |
|---|---|
| Vídeo de la landing | `VIDEO_SRC`, al principio de `site/js/main.js`. Admite un mp4 local o un enlace de YouTube o Vimeo |
| Destino del formulario | `FORM_ENDPOINT`, al principio de `site/js/contact.js` |
| Colores, tamaños y fuente | Variables al principio de `site/css/styles.css` |

## Antes de publicar

- [ ] Añadir el vídeo.
- [ ] Confirmar un envío real del formulario y repetirlo desde el dominio definitivo.
- [ ] Revisar la política de privacidad (`privacidad.html`), a ser posible con un profesional, y actualizarla si se añade un vídeo de YouTube o Vimeo.
- [ ] Comprobar los objetivos B1, B2 y C1 con los descriptores oficiales del MCER.
- [ ] Poner la URL completa de la imagen para redes cuando haya dominio.
- [ ] Elegir el hosting.

## Autor

Daniel Meléndez, profesor de inglés y QA Engineer: [LinkedIn](https://www.linkedin.com/in/daniel-melendez-breto-testing/).
