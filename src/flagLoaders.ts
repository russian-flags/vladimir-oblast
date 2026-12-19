import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "alexandrov": () => import("./loaders/alexandrov.js") as Promise<FlagModule>,
  "vladimir": () => import("./loaders/vladimir.js") as Promise<FlagModule>,
  "gorokhovets": () => import("./loaders/gorokhovets.js") as Promise<FlagModule>,
  "gus-khrustalny": () => import("./loaders/gus-khrustalny.js") as Promise<FlagModule>,
  "kameshkovo": () => import("./loaders/kameshkovo.js") as Promise<FlagModule>,
  "karabanovo": () => import("./loaders/karabanovo.js") as Promise<FlagModule>,
  "kirzhach": () => import("./loaders/kirzhach.js") as Promise<FlagModule>,
  "kovrov": () => import("./loaders/kovrov.js") as Promise<FlagModule>,
  "kolchugino": () => import("./loaders/kolchugino.js") as Promise<FlagModule>,
  "kosteryovo": () => import("./loaders/kosteryovo.js") as Promise<FlagModule>,
  "kurlovo": () => import("./loaders/kurlovo.js") as Promise<FlagModule>,
  "lakinsk": () => import("./loaders/lakinsk.js") as Promise<FlagModule>,
  "melenki": () => import("./loaders/melenki.js") as Promise<FlagModule>,
  "pokrov": () => import("./loaders/pokrov.js") as Promise<FlagModule>,
  "raduzhny": () => import("./loaders/raduzhny.js") as Promise<FlagModule>,
  "sobinka": () => import("./loaders/sobinka.js") as Promise<FlagModule>,
  "strunino": () => import("./loaders/strunino.js") as Promise<FlagModule>,
  "suzdal": () => import("./loaders/suzdal.js") as Promise<FlagModule>,
  "yuryev-polsky": () => import("./loaders/yuryev-polsky.js") as Promise<FlagModule>,
  "murom": () => import("./loaders/murom.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
