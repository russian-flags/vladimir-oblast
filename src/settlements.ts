import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "alexandrov",
    "code": "ALEXANDROV",
    "nameRu": "Александров",
    "nameEn": "Alexandrov",
    "aliases": [
      "Aleksandrov"
    ]
  },
  {
    "slug": "vladimir",
    "code": "VLADIMIR",
    "nameRu": "Владимир",
    "nameEn": "Vladimir",
    "aliases": []
  },
  {
    "slug": "gorokhovets",
    "code": "GOROKHOVETS",
    "nameRu": "Гороховец",
    "nameEn": "Gorokhovets",
    "aliases": [
      "Gorohovets"
    ]
  },
  {
    "slug": "gus-khrustalny",
    "code": "GUS_KHRUSTALNY",
    "nameRu": "Гусь-Хрустальный",
    "nameEn": "Gus-Khrustalny",
    "aliases": [
      "Gus Khrustalnyi"
    ]
  },
  {
    "slug": "kameshkovo",
    "code": "KAMESHKOVO",
    "nameRu": "Камешково",
    "nameEn": "Kameshkovo",
    "aliases": []
  },
  {
    "slug": "karabanovo",
    "code": "KARABANOVO",
    "nameRu": "Карабаново",
    "nameEn": "Karabanovo",
    "aliases": []
  },
  {
    "slug": "kirzhach",
    "code": "KIRZHACH",
    "nameRu": "Киржач",
    "nameEn": "Kirzhach",
    "aliases": [
      "Kirzhatch"
    ]
  },
  {
    "slug": "kovrov",
    "code": "KOVROV",
    "nameRu": "Ковров",
    "nameEn": "Kovrov",
    "aliases": []
  },
  {
    "slug": "kolchugino",
    "code": "KOLCHUGINO",
    "nameRu": "Кольчугино",
    "nameEn": "Kolchugino",
    "aliases": []
  },
  {
    "slug": "kosteryovo",
    "code": "KOSTERYOVO",
    "nameRu": "Костерёво",
    "nameEn": "Kosteryovo",
    "aliases": [
      "Kosterevo"
    ]
  },
  {
    "slug": "kurlovo",
    "code": "KURLOVO",
    "nameRu": "Курлово",
    "nameEn": "Kurlovo",
    "aliases": []
  },
  {
    "slug": "lakinsk",
    "code": "LAKINSK",
    "nameRu": "Лакинск",
    "nameEn": "Lakinsk",
    "aliases": []
  },
  {
    "slug": "melenki",
    "code": "MELENKI",
    "nameRu": "Меленки",
    "nameEn": "Melenki",
    "aliases": []
  },
  {
    "slug": "pokrov",
    "code": "POKROV",
    "nameRu": "Покров",
    "nameEn": "Pokrov",
    "aliases": []
  },
  {
    "slug": "raduzhny",
    "code": "RADUZHNY",
    "nameRu": "Радужный",
    "nameEn": "Raduzhny",
    "aliases": [
      "Raduzhnyi"
    ]
  },
  {
    "slug": "sobinka",
    "code": "SOBINKA",
    "nameRu": "Собинка",
    "nameEn": "Sobinka",
    "aliases": []
  },
  {
    "slug": "strunino",
    "code": "STRUNINO",
    "nameRu": "Струнино",
    "nameEn": "Strunino",
    "aliases": []
  },
  {
    "slug": "suzdal",
    "code": "SUZDAL",
    "nameRu": "Суздаль",
    "nameEn": "Suzdal",
    "aliases": [
      "Suzdal’"
    ]
  },
  {
    "slug": "yuryev-polsky",
    "code": "YURYEV_POLSKY",
    "nameRu": "Юрьев-Польский",
    "nameEn": "Yuryev-Polsky",
    "aliases": [
      "Yuriev Polsky"
    ]
  },
  {
    "slug": "murom",
    "code": "MUROM",
    "nameRu": "Муром",
    "nameEn": "Murom",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
