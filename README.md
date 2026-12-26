# OX Inventory Redesign

**English** · [Español](README.es.md)

A redesign of [ox_inventory](https://github.com/overextended/ox_inventory) for FiveM: your items on the right, the trunk or shop on the left, and your character in the middle.

![The inventory: trunk, filters, shop with basket, clothes and settings](capturas/en/inventario.webp)

**[Download the latest version](../../releases/latest/download/ox-inventory-redesign.zip)** · [ND Development store](https://nd-development.vercel.app/) · [Discord](https://discord.gg/vtxjDhjAUp)

Interface recorded in a browser with sample items. In game, your character fills the gap in the middle.

| Shop with basket | Workbench | Clothes | Settings |
| --- | --- | --- | --- |
| ![Shop](capturas/en/tienda.png) | ![Workbench](capturas/en/taller.png) | ![Clothes](capturas/en/ropa.png) | ![Settings](capturas/en/ajustes.png) |

## What it adds

- **Backpack:** quick slots, category filters and search.
- **Shops with a basket:** pick several products and pay once.
- **Workbench:** shows which materials you have and which are missing.
- **Clothes:** take off and put on each item from the inventory.
- **Rarities:** five levels, each with its own colour.
- **Use, give and drop:** drag the item to the bar at the bottom.
- **Settings for each player:** colour, size, side and item names.
- **Status:** health, armour, hunger and thirst.

Everything else is ox_inventory 2.48.3 untouched: your data, your items and the scripts that use it stay the same.

## Requirements

- Qbox or ESX
- [oxmysql](https://github.com/overextended/oxmysql) and [ox_lib](https://github.com/overextended/ox_lib)
- OneSync

## Install

1. Back up your `ox_inventory` folder.
2. From yours, keep the `data` folder and the images in `web/images`.
3. Download [`ox-inventory-redesign.zip`](../../releases/latest/download/ox-inventory-redesign.zip) and put the `ox_inventory` folder inside it in place, with that same name.
4. Copy your `data` and images over it.
5. Restart the server.

GitHub's "Code › Download ZIP" button doesn't include the built interface. Use the release zip.

<details>
<summary>If you have edited the ox_inventory .lua files</summary>

Copy only `web/build` and `nd` into your folder, plus the `ui_nd_` texts from `locales`. In `fxmanifest.lua`, set `client_scripts` like this:

```lua
client_scripts {
    'init.lua',
    'nd/config.lua',
    'nd/cliente.lua',
}
```

And in `server.cfg`, to see your character without blur:

```
setr inventory:screenblur false
```

</details>

## Configure

In [`nd/config.lua`](nd/config.lua) you choose which items count as food or health, their rarity, and whether clothes can be taken off. A single item can also carry its rarity in its data, with `metadata.rareza`: `comun`, `poco_comun`, `raro`, `epico` or `legendario` (common to legendary).

The language comes from ox_lib: `setr ox:locale en`. The redesign is available in English and Spanish.

## Build the interface

```
cd web
npm install --legacy-peer-deps
npm run build
```

## Credits and license

ox_inventory is the work of [Overextended](https://github.com/overextended): Linden, Luke, Dunak and contributors. ND Development is not affiliated with them; please report problems with this redesign here.

Licensed under [GPL-3.0 or later](LICENSE), like the original. Use it, change it and share it, as long as you keep the license, the notices in [NOTICE.md](NOTICE.md) and the source open. Changes are listed in [CAMBIOS.md](CAMBIOS.md) (in Spanish).

Interface icons: [Phosphor](https://phosphoricons.com), MIT. Item images: the ones that ship with ox_inventory, by [yaroph](https://forum.cfx.re/u/yaroph/). Title font: derived from [Syne](https://gitlab.com/bonjour-monde/fonderie/syne-typeface), OFL 1.1.
