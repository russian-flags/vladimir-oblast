# @russian-flags/vladimir-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Владимирской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

В [списке городов](https://ru.wikipedia.org/wiki/Города_Владимирской_области) Владимирской области 23 города. В пакет вошли 20 флагов городов и муниципальных образований. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Статус и источники приведены в [реестре](assets/sources.json) и [галерее сравнения](gallery/index.html). Реконструкции могут отличаться от оригиналов в деталях.

Без подтверждённого отдельного флага в пакете остались Вязники, Петушки, Судогда.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Включены последние найденные флаги городских поселений. После муниципальной реформы их статус мог измениться. У Покрова исторический флаг принят временно, у Киржача городской флаг принят округом. Для Коврова использована версия 2023 года, для Карабанова — вариант с диагональной перевязью.

В репозитории рядом с каждым SVG сохранены оригинал и контрольные изображения. Небольшие растры обработаны в ImageGen по отдельности. Для исходных SVG используется PNG-рендер. Рабочие материалы и галерея не входят в npm-пакет.

## Превью

| Город | Флаг | slug |
| --- | --- | --- |
| Александров | <img src="./assets/alexandrov/index.svg" width="120" alt="Александров"> | `alexandrov` |
| Владимир | <img src="./assets/vladimir/index.svg" width="120" alt="Владимир"> | `vladimir` |
| Гороховец | <img src="./assets/gorokhovets/index.svg" width="120" alt="Гороховец"> | `gorokhovets` |
| Гусь-Хрустальный | <img src="./assets/gus-khrustalny/index.svg" width="120" alt="Гусь-Хрустальный"> | `gus-khrustalny` |
| Камешково | <img src="./assets/kameshkovo/index.svg" width="120" alt="Камешково"> | `kameshkovo` |
| Карабаново | <img src="./assets/karabanovo/index.svg" width="120" alt="Карабаново"> | `karabanovo` |
| Киржач | <img src="./assets/kirzhach/index.svg" width="120" alt="Киржач"> | `kirzhach` |
| Ковров | <img src="./assets/kovrov/index.svg" width="120" alt="Ковров"> | `kovrov` |
| Кольчугино | <img src="./assets/kolchugino/index.svg" width="120" alt="Кольчугино"> | `kolchugino` |
| Костерёво | <img src="./assets/kosteryovo/index.svg" width="120" alt="Костерёво"> | `kosteryovo` |
| Курлово | <img src="./assets/kurlovo/index.svg" width="120" alt="Курлово"> | `kurlovo` |
| Лакинск | <img src="./assets/lakinsk/index.svg" width="120" alt="Лакинск"> | `lakinsk` |
| Меленки | <img src="./assets/melenki/index.svg" width="120" alt="Меленки"> | `melenki` |
| Покров | <img src="./assets/pokrov/index.svg" width="120" alt="Покров"> | `pokrov` |
| Радужный | <img src="./assets/raduzhny/index.svg" width="120" alt="Радужный"> | `raduzhny` |
| Собинка | <img src="./assets/sobinka/index.svg" width="120" alt="Собинка"> | `sobinka` |
| Струнино | <img src="./assets/strunino/index.svg" width="120" alt="Струнино"> | `strunino` |
| Суздаль | <img src="./assets/suzdal/index.svg" width="120" alt="Суздаль"> | `suzdal` |
| Юрьев-Польский | <img src="./assets/yuryev-polsky/index.svg" width="120" alt="Юрьев-Польский"> | `yuryev-polsky` |
| Муром | <img src="./assets/murom/index.svg" width="120" alt="Муром"> | `murom` |

## Возможности

- Метаданные и SVG-флаги 20 городов.
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/vladimir-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/vladimir-oblast
```

## Быстрый старт

```js
import { loadFlag, settlements } from "@russian-flags/vladimir-oblast";

console.log(settlements[0]);
// {
//   "slug": "alexandrov",
//   "code": "ALEXANDROV",
//   "nameRu": "Александров",
//   "nameEn": "Alexandrov",
//   "aliases": [
//     "Aleksandrov"
//   ]
// }

const image = await loadFlag("vladimir", {
  alt: "Флаг Владимира",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import vladimirFlag from "@russian-flags/vladimir-oblast/flags/vladimir";
import vladimirSvg from "@russian-flags/vladimir-oblast/svg/vladimir";

console.log(vladimirFlag);
console.log(vladimirSvg);
```

Вариант с расширением тоже поддерживается:

```js
import vladimirFlag from "@russian-flags/vladimir-oblast/flags/vladimir.svg";
import vladimirSvg from "@russian-flags/vladimir-oblast/svg/vladimir.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/vladimir-oblast@0.1.0/dist/flags/vladimir.svg" alt="Флаг Владимира" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"yuryev-polsky"`;
- код: `"YURYEV_POLSKY"`;
- русское название: `"Юрьев-Польский"`;
- английское название: `"Yuryev-Polsky"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/vladimir-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("vladimir");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/vladimir-oblast>
- Issues: <https://github.com/russian-flags/vladimir-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
