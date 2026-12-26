# OX Inventory Redesign

[English](README.md) · **Español**

Un rediseño de [ox_inventory](https://github.com/overextended/ox_inventory) para FiveM: tus cosas a la derecha, el maletero o la tienda a la izquierda y tu personaje en el centro.

![El inventario: maletero, filtros, tienda con cesta, ropa y ajustes](capturas/inventario.webp)

**[Descargar la última versión](../../releases/latest/download/ox-inventory-redesign.zip)** · [Tienda de ND Development](https://nd-development.vercel.app/) · [Discord](https://discord.gg/vtxjDhjAUp)

Interfaz grabada en el navegador con objetos de muestra. En el juego, tu personaje sale en el hueco del centro.

| Tienda con cesta | Mesa de trabajo | Ropa | Ajustes |
| --- | --- | --- | --- |
| ![Tienda](capturas/tienda.png) | ![Mesa de trabajo](capturas/taller.png) | ![Ropa](capturas/ropa.png) | ![Ajustes](capturas/ajustes.png) |

## Qué añade

- **Mochila:** accesos rápidos, filtros por categoría y buscador.
- **Tiendas con cesta:** eliges varios productos y pagas una vez.
- **Mesa de trabajo:** enseña qué materiales tienes y cuáles te faltan.
- **Ropa:** quítate y ponte cada prenda desde el inventario.
- **Rarezas:** cinco niveles, con un color para cada uno.
- **Usar, dar y tirar:** arrastra el objeto a la barra de abajo.
- **Ajustes de cada jugador:** color, tamaño, lado y nombres.
- **Estado:** vida, chaleco, hambre y sed.

Lo demás es ox_inventory 2.48.3 sin tocar: tus datos, tus objetos y los scripts que lo usan siguen igual.

## Requisitos

- Qbox o ESX
- [oxmysql](https://github.com/overextended/oxmysql) y [ox_lib](https://github.com/overextended/ox_lib)
- OneSync

## Instalar

1. Haz una copia de tu carpeta `ox_inventory`.
2. Guarda de la tuya la carpeta `data` y las imágenes de `web/images`.
3. Descarga [`ox-inventory-redesign.zip`](../../releases/latest/download/ox-inventory-redesign.zip) y pon la carpeta `ox_inventory` que trae dentro en su sitio, con ese mismo nombre.
4. Copia encima tu `data` y tus imágenes.
5. Reinicia el servidor.

El botón «Code › Download ZIP» de GitHub no trae la interfaz compilada. Usa el zip de la versión.

<details>
<summary>Si has cambiado los .lua de ox_inventory</summary>

Copia solo `web/build` y `nd` a tu carpeta, y los textos `ui_nd_` de `locales`. En `fxmanifest.lua`, deja `client_scripts` así:

```lua
client_scripts {
    'init.lua',
    'nd/config.lua',
    'nd/cliente.lua',
}
```

Y en `server.cfg`, para ver a tu personaje sin desenfoque:

```
setr inventory:screenblur false
```

</details>

## Configurar

En [`nd/config.lua`](nd/config.lua) eliges qué objetos son comida o salud, su rareza y si se puede quitar la ropa. Un objeto suelto también puede llevar rareza en sus datos, con `metadata.rareza`: `comun`, `poco_comun`, `raro`, `epico` o `legendario`.

El idioma sale de ox_lib: `setr ox:locale es`. El rediseño está en español y en inglés.

## Compilar la interfaz

```
cd web
npm install --legacy-peer-deps
npm run build
```

## Créditos y licencia

ox_inventory es obra de [Overextended](https://github.com/overextended): Linden, Luke, Dunak y colaboradores. ND Development no tiene relación con ellos; los fallos de este rediseño, aquí.

Licencia [GPL-3.0 o posterior](LICENSE), la misma del original. Puedes usarlo, cambiarlo y compartirlo si mantienes la licencia, los avisos de [NOTICE.md](NOTICE.md) y el código abierto. Lo que cambia está en [CAMBIOS.md](CAMBIOS.md).

Iconos de la interfaz: [Phosphor](https://phosphoricons.com), MIT. Imágenes de los objetos: las que trae ox_inventory, de [yaroph](https://forum.cfx.re/u/yaroph/). Letra de los títulos: derivada de [Syne](https://gitlab.com/bonjour-monde/fonderie/syne-typeface), OFL 1.1.
