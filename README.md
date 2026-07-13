# Página de cumpleaños para Tatis

Experiencia interactiva creada con Vite, GSAP, Lucide, Canvas Confetti y fuentes locales.
Incluye recuerdos, razones, seis dedicatorias personalizadas, cartas, fotos, videos, audio y
una animación final de flores y corazones.

## Desarrollo

```bash
npm install
npm run dev
```

La página queda disponible en `http://127.0.0.1:5173/`.

## Compilación

```bash
npm run build
```

Vite genera la versión de producción en `dist/`. Vercel detecta el proyecto Vite desde
`package.json`, ejecuta el comando de compilación y publica esa carpeta automáticamente.

## Contenido

- La configuración principal está en `script.js`.
- Los estilos de la experiencia están en `styles.css`.
- Las fotos, videos y audios están organizados en `assets/personas/`.
- La animación final aislada está en `public/flowers/`.
