# Yousry Essam Ayoub | Portfolio

Personal portfolio of **Yousry Essam Ayoub**, Full-Stack .NET Software Engineer based in Cairo, Egypt.

**Live:** https://yousryessam.github.io/yousry-portfolio/

![Site preview](assets/img/preview.png)

## Features

- Bilingual (English / Arabic) with full RTL support
- Dark and light themes, persisted across visits
- Scroll-reveal animations, staggered cards, cursor glow, 3D photo tilt and a scroll progress bar, all respecting `prefers-reduced-motion`
- Fully responsive (desktop, tablet, mobile)
- SEO: meta / Open Graph / Twitter cards, JSON-LD schema, sitemap, robots.txt
- Contact form (FormSubmit, optional Web3Forms) plus WhatsApp deep links
- Zero dependencies and no build step: vanilla HTML, CSS and JavaScript

## Tech stack

HTML5, CSS3 (custom properties, grid, clamp), vanilla JavaScript (i18n, IntersectionObserver), GitHub Pages.

## Project structure

```
├── index.html              # Single-page markup
├── favicon.svg             # Logo / favicon
├── site.webmanifest        # PWA manifest
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/
    │   └── style.css       # All styles, themes, animations
    ├── js/
    │   ├── data.js         # Content and EN/AR translations
    │   └── app.js          # Rendering, i18n, theme, form, effects
    ├── img/
    │   ├── yousry.jpg      # Profile photo
    │   ├── icons/          # Favicons, touch icons, OG image
    │   ├── projects/       # Project covers
    │   ├── awards/         # Contest photos
    │   └── logos/          # Company and university logos
    └── docs/
        ├── yousry-ayoub-resume.pdf
        └── certificates/   # Contest certificates
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Deployment

Deployed with GitHub Pages from the `main` branch (root).

## Contact

- Email: yousry.essam.ayoub@gmail.com
- WhatsApp: +20 1289 529 751
- [LinkedIn](https://linkedin.com/in/yousryessam) · [GitHub](https://github.com/YousryEssam) · [Khamsat](https://khamsat.com/user/yousryessam)

© 2026 Yousry Essam Ayoub
