import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "alexandrov",
    "code": "ALEXANDROV",
    "nameRu": "Александров",
    "nameEn": "Alexandrov",
    "flagAlt": "Флаг: Город Александров",
    "aliases": [
      "Aleksandrov"
    ]
  },
  {
    "slug": "vladimir",
    "code": "VLADIMIR",
    "nameRu": "Владимир",
    "nameEn": "Vladimir",
    "flagAlt": "Флаг: Город Владимир",
    "aliases": []
  },
  {
    "slug": "gorokhovets",
    "code": "GOROKHOVETS",
    "nameRu": "Гороховец",
    "nameEn": "Gorokhovets",
    "flagAlt": "Флаг: Город Гороховец",
    "aliases": [
      "Gorohovets"
    ]
  },
  {
    "slug": "gus-khrustalny",
    "code": "GUS_KHRUSTALNY",
    "nameRu": "Гусь-Хрустальный",
    "nameEn": "Gus-Khrustalny",
    "flagAlt": "Флаг: Город Гусь-Хрустальный",
    "aliases": [
      "Gus Khrustalnyi"
    ]
  },
  {
    "slug": "kameshkovo",
    "code": "KAMESHKOVO",
    "nameRu": "Камешково",
    "nameEn": "Kameshkovo",
    "flagAlt": "Флаг: Город Камешково",
    "aliases": []
  },
  {
    "slug": "karabanovo",
    "code": "KARABANOVO",
    "nameRu": "Карабаново",
    "nameEn": "Karabanovo",
    "flagAlt": "Флаг: Город Карабаново",
    "aliases": []
  },
  {
    "slug": "kirzhach",
    "code": "KIRZHACH",
    "nameRu": "Киржач",
    "nameEn": "Kirzhach",
    "flagAlt": "Флаг: Киржачский муниципальный округ",
    "aliases": [
      "Kirzhatch"
    ]
  },
  {
    "slug": "kovrov",
    "code": "KOVROV",
    "nameRu": "Ковров",
    "nameEn": "Kovrov",
    "flagAlt": "Флаг: Город Ковров",
    "aliases": []
  },
  {
    "slug": "kolchugino",
    "code": "KOLCHUGINO",
    "nameRu": "Кольчугино",
    "nameEn": "Kolchugino",
    "flagAlt": "Флаг: Кольчугинский муниципальный округ",
    "aliases": []
  },
  {
    "slug": "kosteryovo",
    "code": "KOSTERYOVO",
    "nameRu": "Костерёво",
    "nameEn": "Kosteryovo",
    "flagAlt": "Флаг: Город Костерёво",
    "aliases": [
      "Kosterevo"
    ]
  },
  {
    "slug": "kurlovo",
    "code": "KURLOVO",
    "nameRu": "Курлово",
    "nameEn": "Kurlovo",
    "flagAlt": "Флаг: Город Курлово",
    "aliases": []
  },
  {
    "slug": "lakinsk",
    "code": "LAKINSK",
    "nameRu": "Лакинск",
    "nameEn": "Lakinsk",
    "flagAlt": "Флаг: Город Лакинск",
    "aliases": []
  },
  {
    "slug": "melenki",
    "code": "MELENKI",
    "nameRu": "Меленки",
    "nameEn": "Melenki",
    "flagAlt": "Флаг: Город Меленки",
    "aliases": []
  },
  {
    "slug": "pokrov",
    "code": "POKROV",
    "nameRu": "Покров",
    "nameEn": "Pokrov",
    "flagAlt": "Флаг: Городской округ Покров",
    "aliases": []
  },
  {
    "slug": "raduzhny",
    "code": "RADUZHNY",
    "nameRu": "Радужный",
    "nameEn": "Raduzhny",
    "flagAlt": "Флаг: Город Радужный",
    "aliases": [
      "Raduzhnyi"
    ]
  },
  {
    "slug": "sobinka",
    "code": "SOBINKA",
    "nameRu": "Собинка",
    "nameEn": "Sobinka",
    "flagAlt": "Флаг: Город Собинка",
    "aliases": []
  },
  {
    "slug": "strunino",
    "code": "STRUNINO",
    "nameRu": "Струнино",
    "nameEn": "Strunino",
    "flagAlt": "Флаг: Город Струнино",
    "aliases": []
  },
  {
    "slug": "suzdal",
    "code": "SUZDAL",
    "nameRu": "Суздаль",
    "nameEn": "Suzdal",
    "flagAlt": "Флаг: Город Суздаль",
    "aliases": [
      "Suzdal’"
    ]
  },
  {
    "slug": "yuryev-polsky",
    "code": "YURYEV_POLSKY",
    "nameRu": "Юрьев-Польский",
    "nameEn": "Yuryev-Polsky",
    "flagAlt": "Флаг: Город Юрьев-Польский",
    "aliases": [
      "Yuriev Polsky"
    ]
  },
  {
    "slug": "murom",
    "code": "MUROM",
    "nameRu": "Муром",
    "nameEn": "Murom",
    "flagAlt": "Флаг: Округ Муром",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
