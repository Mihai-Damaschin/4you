import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

// Copy for /evacuator/chisinau, the Chișinău campaign page. RO and RU follow the design; EN is a translation of it.
// Sector and suburb names come from lib/landing/areas.ts; photo captions and part of the FAQ from the dictionaries.

export const CHISINAU_SLUG = "evacuator/chisinau";

type Item = { title: string; text: string };

export type ChisinauCopy = {
  title: string;
  description: string;
  h1: [string, string, string];
  // Rendered as: lead[0] <strong>lead[1]</strong> lead[2] <strong>lead[3]</strong>
  lead: [string, string, string, string];
  heroAlt: string;
  stats: { value: string; label: string; accent?: boolean }[];
  whenTitle: string;
  whenFeatured: Item;
  whenItems: Item[];
  priceEyebrow: string;
  pricePrefix: string;
  priceValue: string;
  priceText: string;
  zonesTitle: string;
  sectorsLabel: string;
  suburbsLabel: string;
  faqTitle: string;
  faqFirst: { q: string; a: string };
  finalLine: string;
  finalAccent: string;
};

const COPY: Record<Locale, ChisinauCopy> = {
  ro: {
    title: "Evacuator Chișinău 24/7 — sosim în 20–30 min, de la 250 lei | 4You",
    description:
      "Evacuator în Chișinău non-stop: ajungem în medie în 20–30 de minute în toate sectoarele și suburbiile. Platformă de 6 m cu troliu electric, de la 250 lei. Sună: 060 55 1000.",
    h1: ["EVACUATOR", "CHIȘINĂU", "24/7"],
    lead: ["Ajungem în medie în ", "20–30 de minute", ", în toate sectoarele și suburbiile. ", "De la 250 lei."],
    heroAlt: "Evacuatorul 4You noaptea în Chișinău, cu o mașină pe platformă",
    stats: [
      { value: "20–30 MIN", label: "sosire medie" },
      { value: "NON-STOP", label: "noaptea și de sărbători" },
      { value: "PLATFORMĂ DE 6 M", label: "cu troliu electric" },
      { value: "DE LA 250 LEI", label: "preț confirmat la telefon", accent: true },
    ],
    whenTitle: "CÂND NE CHEMI",
    whenFeatured: {
      title: "MAȘINA NU PORNEȘTE",
      text: "Venim cu echipament de pornire și încărcăm bateria pe loc. Dacă tot nu pornește, o ducem la service sau acasă.",
    },
    whenItems: [
      {
        title: "AI AVUT UN ACCIDENT",
        text: "După ce termini actele cu poliția sau asiguratorul, încărcăm mașina și o ducem unde ne spui.",
      },
      { title: "ROȚILE SUNT BLOCATE", text: "Troliul electric o trage pe platformă, nu trebuie să o împingi." },
      { title: "AI MOTOCICLETĂ SAU ATV", text: "Le transportăm și pe ele." },
    ],
    priceEyebrow: "CÂT COSTĂ UN EVACUATOR ÎN CHIȘINĂU",
    pricePrefix: "DE LA",
    priceValue: "250 LEI.",
    priceText:
      "Prețul final depinde de distanță și de tipul mașinii. Îl afli la telefon, înainte să plecăm, fără costuri ascunse. Asigurarea de bază este inclusă.",
    zonesTitle: "UNDE AJUNGEM",
    sectorsLabel: "Sectoare",
    suburbsLabel: "Suburbii",
    faqTitle: "ÎNTREBĂRI FRECVENTE",
    faqFirst: {
      q: "Cât costă un evacuator în Chișinău?",
      a: "De la 250 lei. Prețul final depinde de distanță și de tipul mașinii și ți-l spunem la telefon, înainte să plecăm.",
    },
    finalLine: "TE-AI OPRIT?",
    finalAccent: "VENIM NOI.",
  },
  ru: {
    title: "Эвакуатор Кишинёв 24/7 — приедем за 20–30 мин, от 250 лей | 4You",
    description:
      "Круглосуточный эвакуатор в Кишинёве: приезжаем в среднем за 20–30 минут во все секторы и пригороды. Платформа 6 м с электролебёдкой, от 250 лей. Звоните: 060 55 1000.",
    h1: ["ЭВАКУАТОР", "КИШИНЁВ", "24/7"],
    lead: ["Приезжаем в среднем за ", "20–30 минут", " во все секторы и пригороды. ", "От 250 лей."],
    heroAlt: "Эвакуатор 4You ночью в Кишинёве с машиной на платформе",
    stats: [
      { value: "20–30 МИН", label: "среднее время прибытия" },
      { value: "КРУГЛОСУТОЧНО", label: "ночью и в праздники" },
      { value: "ПЛАТФОРМА 6 М", label: "с электролебёдкой" },
      { value: "ОТ 250 ЛЕЙ", label: "цену называем по телефону", accent: true },
    ],
    whenTitle: "КОГДА НАС ВЫЗЫВАЮТ",
    whenFeatured: {
      title: "МАШИНА НЕ ЗАВОДИТСЯ",
      text: "Приедем с пусковым устройством и прикурим аккумулятор на месте. Если не заведётся, отвезём в сервис или домой.",
    },
    whenItems: [
      {
        title: "ПОПАЛИ В ДТП",
        text: "Когда оформление с полицией или страховой закончено, погрузим машину и отвезём, куда скажете.",
      },
      { title: "ЗАБЛОКИРОВАНЫ КОЛЁСА", text: "Электролебёдка затянет машину на платформу, толкать не нужно." },
      { title: "МОТОЦИКЛ ИЛИ КВАДРОЦИКЛ", text: "Их тоже перевозим." },
    ],
    priceEyebrow: "СКОЛЬКО СТОИТ ЭВАКУАТОР В КИШИНЁВЕ",
    pricePrefix: "ОТ",
    priceValue: "250 ЛЕЙ.",
    priceText:
      "Итоговая цена зависит от расстояния и типа машины. Назовём её по телефону до выезда, без скрытых платежей. Базовая страховка включена.",
    zonesTitle: "КУДА ПРИЕЗЖАЕМ",
    sectorsLabel: "Секторы",
    suburbsLabel: "Пригороды",
    faqTitle: "ВОПРОСЫ И ОТВЕТЫ",
    faqFirst: {
      q: "Сколько стоит эвакуатор в Кишинёве?",
      a: "От 250 лей. Итоговая цена зависит от расстояния и типа машины, назовём её по телефону до выезда.",
    },
    finalLine: "ЗАГЛОХ?",
    finalAccent: "МЫ ПРИЕДЕМ.",
  },
  en: {
    title: "Tow Truck Chișinău 24/7 — there in 20–30 min, from 250 MDL | 4You",
    description:
      "24/7 tow truck in Chișinău: we arrive in 20–30 minutes on average, in every district and suburb. 6 m flatbed with an electric winch, from 250 MDL. Call: 060 55 1000.",
    h1: ["TOW TRUCK", "CHIȘINĂU", "24/7"],
    lead: ["We arrive in ", "20–30 minutes", " on average, in every district and suburb. ", "From 250 MDL."],
    heroAlt: "The 4You tow truck at night in Chișinău, with a car on the flatbed",
    stats: [
      { value: "20–30 MIN", label: "average arrival" },
      { value: "24/7", label: "nights and holidays too" },
      { value: "6 M FLATBED", label: "with an electric winch" },
      { value: "FROM 250 MDL", label: "price confirmed on the phone", accent: true },
    ],
    whenTitle: "WHEN TO CALL US",
    whenFeatured: {
      title: "THE CAR WON'T START",
      text: "We come with a jump starter and charge the battery on the spot. If it still won't start, we take it to a garage or home.",
    },
    whenItems: [
      {
        title: "YOU'VE HAD AN ACCIDENT",
        text: "Once the paperwork with the police or the insurer is done, we load the car and take it wherever you say.",
      },
      { title: "THE WHEELS ARE LOCKED", text: "The electric winch pulls it onto the flatbed, so you don't have to push it." },
      { title: "A MOTORCYCLE OR ATV", text: "We carry those too." },
    ],
    priceEyebrow: "HOW MUCH A TOW TRUCK COSTS IN CHIȘINĂU",
    pricePrefix: "FROM",
    priceValue: "250 MDL.",
    priceText:
      "The final price depends on the distance and the type of car. You get it on the phone, before we set off, with no hidden costs. Basic insurance is included.",
    zonesTitle: "WHERE WE GO",
    sectorsLabel: "Districts",
    suburbsLabel: "Suburbs",
    faqTitle: "QUESTIONS & ANSWERS",
    faqFirst: {
      q: "How much does a tow truck cost in Chișinău?",
      a: "From 250 MDL. The final price depends on the distance and the type of car, and we tell you on the phone before we set off.",
    },
    finalLine: "BROKEN DOWN?",
    finalAccent: "WE'LL COME.",
  },
};

export const getChisinauCopy = (lang: Locale) => COPY[lang];

// The rest of the FAQ is taken from the home page, in this order: arrival time, nights & holidays,
// what to say on the phone, insurance. Indices into t.faq.items — keep them in step if that list is reordered.
const FAQ_FROM_HOME = [1, 2, 7, 8];

export function chisinauFaq(c: ChisinauCopy, t: Dictionary) {
  return [c.faqFirst, ...FAQ_FROM_HOME.map((i) => t.faq.items[i])];
}
