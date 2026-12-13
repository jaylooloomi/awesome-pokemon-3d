<h1 align="center">Awesome Pokémon 3D</h1>

<p align="center">
  <b>Find a Pokémon. Inspect the mesh. Get the GLB.</b><br>
  A searchable 3D asset library for web projects, modeling references and 3D print preparation.
</p>

<p align="center">
  <a href="web/data/species.json"><img src="https://img.shields.io/badge/species-1%2C025-ffda56" alt="1,025 species"></a>
  <a href="web/data/availability.json"><img src="https://img.shields.io/badge/GLB_paths-1%2C322-49cfc2" alt="1,322 indexed GLB paths"></a>
  <a href="web/models/"><img src="https://img.shields.io/badge/bundled_GLBs-35-blue" alt="35 bundled GLBs"></a>
</p>

<p align="center">
  🌐 <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/"><b>Open the 3D Pokédex</b></a> ·
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/#resources">Browse resources</a> ·
  <a href="web/data/dex.json">Model index</a> ·
  <a href="web/contribute.md">Contribute</a>
</p>

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/explore-en.jpg" width="900" alt="Cyndaquil in the Johto Pokédex with its evolution line"></a><br><sub>Select the image to explore Cyndaquil in 3D.</sub></p>

## Use cases

| I want to… | Start here |
| --- | --- |
| Find a favorite quickly | Search by name or National Dex number across nine generations. Follow the evolution line if you remember only a related species. |
| Pick a model for 3D printing | Rotate it to inspect the silhouette, thin parts and contact points. Download the GLB for mesh repair and slicing. |
| Study a shape while modeling | Switch between front, side and rear views. Use wireframe to see how the surface is built. |
| Build a Three.js viewer | Try a small sample below, then use the form index to resolve model URLs. |
| Fill a gap in the library | Submit an editable source, GLB preview, build notes and license under the species ID. |

## Try a model

Open a preview, choose an available form and rotate or zoom. On desktop, open **Studio** for mesh counts, triangle counts, wireframe and download. On mobile, use the download button below the preview.

| National Dex | Interactive preview | Bundled file |
| --- | --- | --- |
| #0155 | [Cyndaquil](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155) | [155.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/155.glb) |
| #0006 | [Charizard](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6) | [006.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/006.glb) |
| #0025 | [Pikachu](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=25) | [025.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/025.glb) |
| #0252 | [Treecko](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252) | [252.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/252.glb) |

<p align="center"><img src="docs/images/inspect-en.jpg" width="900" alt="Cyndaquil wireframe and mesh statistics"></p>

## Compare base stats

Choose another stage in the evolution line. The solid polygon shows the selected form and the dashed outline shows your previous selection. Each axis runs from 0 to 255. Numbers beside the stats show the change. [PokéAPI data](web/data/stats.json) · [Refresh script](tools/build_stats.py)

## Preparing a 3D print

**The viewer supplies GLBs for inspection. It does not generate print-ready STL or 3MF files.** A flame that looks connected from the front may be a separate shell. Check the model from behind and underneath before choosing a pose.

1. Import the GLB into a mesh editor. Set the intended physical size and check for open edges, disconnected parts and thin walls.
2. Repair the mesh, add a base if needed, and export a format your slicer accepts, such as STL or 3MF.
3. Preview the layers and supports in your slicer. Check the source terms before sharing files or selling prints.

## Asset index

The National Dex number connects names, thumbnails, evolution data and available forms. The snapshot covers **1,025 species** across generations I–IX. **1,322 upstream GLB paths** include multiple forms of the same species. Only **35 GLBs** ship in this repository. Other matched models load on demand.

| Resource | Files |
| --- | --- |
| Models and artwork | [GLB](web/models/) · [PNG](web/thumb/) |
| Forms and upstream paths | [dex.json](web/data/dex.json) · [availability.json](web/data/availability.json) |
| Species, types and evolution | [species.json](web/data/species.json) · [types.json](web/data/types.json) · [lineage.json](web/data/lineage.json) |
| Names and descriptions in five languages | [translations.json](web/data/translations.json) |
| Three.js viewer | [app.js](web/src/app.js) · [vendor](web/vendor/) |

Run this in the browser console on the live Pokédex to list the indexed forms for Cyndaquil. Use the returned URLs with a viewer that supports Draco and WebP.

```js
const dex = await fetch('./data/dex.json').then(response => response.json())
const entry = dex.pokemon.find(p => p.id === 155)
console.table(entry?.forms.map(({ name, model }) => ({ name, model })) ?? [])
```

<details>
<summary><b>Run locally with Python 3</b></summary>

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

[Open local preview](http://127.0.0.1:8793/)

</details>

## FAQ

**Why does a species appear without a model?** The species list is independent of model availability. An unmatched entry may need a corrected mapping or a new asset.

**Can I use the whole collection offline?** Cloning includes the bundled files. External models and thumbnails still need a connection.

## Contributing

Check existing assets and pull requests first. Follow the [submission guide](web/contribute.md) and create a folder such as `web/community/0155/my-cyndaquil/`. Include editable source, a GLB preview, author, license and rebuild instructions. Submit only files you have permission to share.

## Credits and licensing

Models and metadata come from [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets) and [api-server](https://github.com/Pokemon-3D-api/api-server). See [showcase](https://github.com/Pokemon-3D-api/showcase) for another viewer. Pokédex data and artwork come from [PokéAPI](https://github.com/PokeAPI/pokeapi) and [sprites](https://github.com/PokeAPI/sprites), with some descriptions supplemented locally.

Unofficial fan project. Pokémon characters, trademarks and assets belong to their respective owners. Review the [upstream asset license](web/models/LICENSE-pokemon-assets.txt), [third-party notices](web/vendor/) and each work’s terms before reuse or redistribution.
