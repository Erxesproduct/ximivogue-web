import type { DeliveryZone, OrderStatus, StoreBranch } from "./types";

/**
 * Verified official business configuration from https://ximivogue.mn/ (Shop ID 6465).
 * Note: Live website lists phone 88431887 & email bumbugurmarketing@gmail.com;
 * alternate public listings mention 85164608 / bumbugumburmarketing@gmail.com.
 * Keep configurable here so owner can confirm and update in one place.
 */
export const STORE_CONFIG = {
  brandName: "XIMIVOGUE",
  brandFull: "XIMIVOGUE Mongolia",
  sloganEn: "XIMIVOGUE — LITTLE THINGS, BIG HAPPINESS.",
  subtitleMn: "Өдөр тутмын жижигхэн баяр баясгалан эндээс эхэлнэ.",
  phone: "88431887",
  email: "bumbugurmarketing@gmail.com",
  social: {
    facebook: "https://www.facebook.com/XimivogueMongoliaOfficial/",
    instagram: "https://www.instagram.com/ximivogue.mongolia/",
    youtube: "https://www.youtube.com/c/XIMIVOGUE/",
  },
  deliveryTimeframe: "Захиалга баталгаажсанаас хойш 2–3 өдөрт таны хаяг дээр хүргэгдэнэ.",
  paymentRule:
    "Хүргэлтийн төлбөр 7,700₮. Захиалга цуцалсан тохиолдолд цуцлалтын 7,700₮ хураамж төлөхийг анхаарна уу.",
  branches: [
    {
      id: "sodon-bumbugur",
      name: "Салбар 1 · Содон Бөмбөгөр",
      address: "Содон бөмбөгөр худалдааны төв, 1 давхар",
      hours: "10:00 – 19:30",
      closedNote: "Лхагва гарагт амарна",
    },
    {
      id: "tara-center",
      name: "Салбар 2 · Tara Center",
      address: "ХУД, 15-р хороо, ИМАРТ-ын баруун талд TARA CENTER, 1 давхар",
      hours: "Өдөр бүр 10:00 – 21:00",
    },
  ] satisfies StoreBranch[],
  deliveryZones: [
    {
      id: "ub-standard",
      title: "Улаанбаатар — Үндсэн хүргэлт",
      description: "Улаанбаатар хот доторх хаягаар хүргэлт (2–3 өдөр)",
      fee: 7700,
      eta: "2–3 өдөр",
    },
    {
      id: "pickup-bumbugur",
      title: "Содон бөмбөгөр салбараас өөрөө авах",
      description: "Содон бөмбөгөр 1 давхар · 10:00–19:30 (Лхагва гарагт амарна)",
      fee: 0,
      eta: "Бэлэн болмогц",
      isPickup: true,
    },
    {
      id: "pickup-tara",
      title: "Tara Center салбараас өөрөө авах",
      description: "ХУД, 15-р хороо, Tara Center 1 давхар · Өдөр бүр 10:00–21:00",
      fee: 0,
      eta: "Бэлэн болмогц",
      isPickup: true,
    },
  ] satisfies DeliveryZone[],
  orderStatuses: {
    pending_payment: {
      label: "Төлбөр хүлээгдэж байна",
      description: "Захиалга бүртгэгдсэн. QPay / дансны шилжүүлэг баталгаажихыг хүлээж байна.",
    },
    payment_confirmed: {
      label: "Төлбөр баталгаажсан",
      description: "Таны захиалгын төлбөр амжилттай баталгаажлаа.",
    },
    preparing: {
      label: "Савлаж бэлтгэж байна",
      description: "Хөөрхөн захиалгыг тань нямбай савлаж бэлтгэж байна.",
    },
    out_for_delivery: {
      label: "Хүргэлтэнд гарсан",
      description: "Хүргэлтийн ажилтан таны хаяг руу гарсан байна.",
    },
    delivered: {
      label: "Хүргэгдсэн",
      description: "Захиалга амжилттай хүлээлгэн өгөгдлөө.",
    },
    cancelled: {
      label: "Цуцлагдсан",
      description: "Захиалга цуцлагдсан байна.",
    },
  } satisfies Record<OrderStatus, { label: string; description: string }>,
} as const;
