# Portfolio — Michael Fleitas

Portfolio web personal en **HTML / CSS / JS puro** (sin frameworks ni build).
Bilingüe ES/EN, dark mode por defecto, responsive y accesible.

## Estructura

```
portfolio/
├── index.html        # Estructura semántica + contenido (atributos data-es / data-en)
├── styles.css        # Estilos, variables de tema, responsive, sidebar fija
├── script.js         # Toggle tema, toggle idioma, scroll-reveal, smooth scroll
├── assets/
│   └── profile.jpg   # Foto de perfil
└── README.md
```

## Ver en local

Abrí `index.html` directamente en el navegador (doble clic) o, mejor, serví la carpeta:

```powershell
# Opción simple si tenés Python
python -m http.server 8080
# luego abrí http://localhost:8080
```

## Publicar

### GitHub Pages
1. Creá un repo (p. ej. `portfolio`) y subí estos archivos a la raíz.
2. En **Settings → Pages**, elegí la rama `main` y carpeta `/root`.
3. Tu sitio queda en `https://<usuario>.github.io/portfolio/`.
   - Tip: si nombrás el repo `<usuario>.github.io`, queda en la raíz del dominio.

### Netlify
1. Entrá a Netlify → **Add new site → Deploy manually**.
2. Arrastrá la carpeta `portfolio/` completa.
3. Listo: Netlify te da una URL pública (podés cambiarla en Site settings).

## Qué personalizar después

- **LinkedIn**: el slug está asumido como `michael-fleitas`. Verificá la URL real en
  `index.html` (búscalo: aparece en la sidebar y en Contacto).
- **CV**: el botón "Descargar CV" está deshabilitado. Subí tu CV (p. ej. `assets/cv.pdf`)
  y cambiá su `href="#"` por `href="assets/cv.pdf"`, quitando la clase `is-disabled`.
- **GitHub / otros links**: no se incluyó GitHub; podés agregar otro `<li>` en `.socials`.
- **Color de acento**: definido en `styles.css` como `--accent-strong: #0047AB`.
- **Textos**: cada texto tiene su versión ES e inglés en los atributos `data-es` / `data-en`.
  Editá ambos para mantener el bilingüe consistente.
- **Open Graph / imagen social**: `og:image` apunta a `assets/profile.jpg`; podés crear
  una imagen 1200×630 dedicada para que se vea mejor al compartir el link.
