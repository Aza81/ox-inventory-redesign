# Cambios sobre ox_inventory 2.48.3

Obra original de Overextended: https://github.com/overextended/ox_inventory
Rediseño de ND Development, diciembre de 2026. Misma licencia: GPL-3.0 o posterior.

- `web/src/nd`, `web/src/iconos`, `web/src/fuentes`: interfaz nueva.
- `web/src/index.scss`, `web/src/App.tsx`, `web/src/main.tsx`, `web/index.html`, `web/vite.config.ts` y `web/src/components`: adaptados a la interfaz nueva.
- `nd/config.lua` y `nd/cliente.lua`: categorías, rarezas, ropa y estado del personaje.
- `fxmanifest.lua`: carga la carpeta `nd`.
- `init.lua`: `inventory:screenblur` viene apagado.
- `README.md`, `README.es.md` y `capturas`: presentación del rediseño. La documentación del original está en https://overextended.dev/docs/ox_inventory
- `CONTRIBUTING.md`: quitado, porque habla de colaborar con el proyecto original.
- `locales/es.json` y `locales/en.json`: textos nuevos.

Para compilar la interfaz: `cd web`, `npm install --legacy-peer-deps`, `npm run build`.
