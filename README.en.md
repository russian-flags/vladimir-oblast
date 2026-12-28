# @russian-flags/vladimir-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Vladimir Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Владимирской_области) covers 23 cities. The package includes 20 city and municipal flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

No verified city flag is included for Vyazniki, Petushki, Sudogda.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

The collection includes the last documented urban settlement flags. Their status may have changed after municipal reorganization. Pokrov temporarily adopted its historical flag. Kirzhach retained its city flag for the municipality. Kovrov uses the 2023 design and Karabanovo uses the diagonal sash.

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

## Preview

| City | Flag | Size | slug |
| --- | --- | ---: | --- |
| [Alexandrov](<https://commons.wikimedia.org/wiki/File:Flag_of_Aleksandrov_(Vladimir_oblast).png>) | <img src="./assets/alexandrov/index.svg" width="120" alt="Alexandrov"> | 3.28 KB | `alexandrov` |
| [Vladimir](<https://commons.wikimedia.org/wiki/File:Flag_of_Vladimir.svg>) | <img src="./assets/vladimir/index.svg" width="120" alt="Vladimir"> | 5.48 KB | `vladimir` |
| [Gorokhovets](<https://commons.wikimedia.org/wiki/File:Flag_of_Gorokhovets_(Vladimirskaya_oblast).svg>) | <img src="./assets/gorokhovets/index.svg" width="120" alt="Gorokhovets"> | 3.94 KB | `gorokhovets` |
| [Gus-Khrustalny](<https://commons.wikimedia.org/wiki/File:Flag_of_Gus-Khrustalny_(Vladimir_Oblast).svg>) | <img src="./assets/gus-khrustalny/index.svg" width="120" alt="Gus-Khrustalny"> | 476 bytes | `gus-khrustalny` |
| [Kameshkovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Kameshkovo_(Vladimir_oblast).png>) | <img src="./assets/kameshkovo/index.svg" width="120" alt="Kameshkovo"> | 2.58 KB | `kameshkovo` |
| [Karabanovo](<https://www.vexillographia.ru/russia/subjects/towns/karaban.htm>) | <img src="./assets/karabanovo/index.svg" width="120" alt="Karabanovo"> | 920 bytes | `karabanovo` |
| [Kirzhach](<https://commons.wikimedia.org/wiki/File:Flag_of_Kirzhach_(Vladimirskaya_oblast).gif>) | <img src="./assets/kirzhach/index.svg" width="120" alt="Kirzhach"> | 6.63 KB | `kirzhach` |
| [Kovrov](<https://www.vexillographia.ru/russia/subjects/towns/kovrov.htm>) | <img src="./assets/kovrov/index.svg" width="120" alt="Kovrov"> | 1.52 KB | `kovrov` |
| [Kolchugino](<https://commons.wikimedia.org/wiki/File:Flag_of_Kolchugino_(Vladimir_oblast).png>) | <img src="./assets/kolchugino/index.svg" width="120" alt="Kolchugino"> | 2.10 KB | `kolchugino` |
| [Kosteryovo](<https://www.vexillographia.ru/russia/subjects/towns/kosterev.htm>) | <img src="./assets/kosteryovo/index.svg" width="120" alt="Kosteryovo"> | 1.68 KB | `kosteryovo` |
| [Kurlovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Kurlovo_(Vladimirskaya_oblast).png>) | <img src="./assets/kurlovo/index.svg" width="120" alt="Kurlovo"> | 3.88 KB | `kurlovo` |
| [Lakinsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Lakinsk_(Vladimirskaya_oblast).png>) | <img src="./assets/lakinsk/index.svg" width="120" alt="Lakinsk"> | 2.97 KB | `lakinsk` |
| [Melenki](<https://commons.wikimedia.org/wiki/File:Flag_of_Melenki.png>) | <img src="./assets/melenki/index.svg" width="120" alt="Melenki"> | 1.74 KB | `melenki` |
| [Pokrov](<https://www.pokrovcity.ru/city/gerb.php>) | <img src="./assets/pokrov/index.svg" width="120" alt="Pokrov"> | 2.05 KB | `pokrov` |
| [Raduzhny](<https://commons.wikimedia.org/wiki/File:Flag_of_Raduzhny_(Vladimir_oblast).png>) | <img src="./assets/raduzhny/index.svg" width="120" alt="Raduzhny"> | 635 bytes | `raduzhny` |
| [Sobinka](<https://commons.wikimedia.org/wiki/File:Flag_of_Sobinka.gif>) | <img src="./assets/sobinka/index.svg" width="120" alt="Sobinka"> | 651 bytes | `sobinka` |
| [Strunino](<https://commons.wikimedia.org/wiki/File:Flag_of_Strunino_city.gif>) | <img src="./assets/strunino/index.svg" width="120" alt="Strunino"> | 523 bytes | `strunino` |
| [Suzdal](<https://commons.wikimedia.org/wiki/File:Flag_of_Suzdal_(Vladimir_oblast).png>) | <img src="./assets/suzdal/index.svg" width="120" alt="Suzdal"> | 5.17 KB | `suzdal` |
| [Yuryev-Polsky](<https://commons.wikimedia.org/wiki/File:Flag_of_Yuryev-Polsky.png>) | <img src="./assets/yuryev-polsky/index.svg" width="120" alt="Yuryev-Polsky"> | 10.22 KB | `yuryev-polsky` |
| [Murom](<https://murom.info/flag/>) | <img src="./assets/murom/index.svg" width="120" alt="Murom"> | 668 bytes | `murom` |

## Features

- Metadata and SVG flags for 20 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/vladimir-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/vladimir-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/vladimir-oblast";

console.log(settlements[0]);
// {
//   "slug": "alexandrov",
//   "code": "ALEXANDROV",
//   "nameRu": "Александров",
//   "nameEn": "Alexandrov",
//   "flagAlt": "Флаг: Город Александров",
//   "aliases": [
//     "Aleksandrov"
//   ]
// }

const image = await loadFlag("vladimir", {
  alt: "Flag of Vladimir",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import vladimirFlag from "@russian-flags/vladimir-oblast/flags/vladimir";
import vladimirSvg from "@russian-flags/vladimir-oblast/svg/vladimir";

console.log(vladimirFlag);
console.log(vladimirSvg);
```

The extension variant is supported too:

```js
import vladimirFlag from "@russian-flags/vladimir-oblast/flags/vladimir.svg";
import vladimirSvg from "@russian-flags/vladimir-oblast/svg/vladimir.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/vladimir-oblast@0.1.0/dist/flags/vladimir.svg" alt="Flag of Vladimir" />
```

## City Lookup

Most functions accept:

- slug: `"yuryev-polsky"`;
- code: `"YURYEV_POLSKY"`;
- Russian name: `"Юрьев-Польский"`;
- English name: `"Yuryev-Polsky"`;
- alias: `"Yuriev Polsky"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/vladimir-oblast";

console.log(settlements.length); // 20
console.log(settlementSlugs.includes("vladimir")); // true

console.log(resolveSettlementSlug("VLADIMIR")); // "vladimir"
console.log(resolveSettlementSlug("Владимир")); // "vladimir"
console.log(resolveSettlementSlug("YURYEV_POLSKY")); // "yuryev-polsky"
console.log(resolveSettlementSlug("Yuriev Polsky")); // "yuryev-polsky"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/vladimir-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("vladimir");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/vladimir-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/vladimir-oblast>
- Issues: <https://github.com/russian-flags/vladimir-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
