import type { OrderStatusKey } from "./types";

export interface DeliveryZoneConfig {
  id: string;
  title: string;
  fee: number;
  freeThreshold: number | null;
  eta: string;
  coverage: string;
  note: string;
  isPickup?: boolean;
}

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: string;
  description: string;
  step: number;
}

export const LUSCINIA_CONFIG = {
  brandName: "LUSCINIA",
  brandSubtitle: "THE ITALIAN GROOMING ATELIER",
  phone: "89003184",
  email: "bulbul@luscinia.mn",
  storeLocation: {
    name: "Luscinia Showroom — The One Residence",
    address: "СБД 1-р хороо, The One Residence хотхон, 26Д байр, 1 тоот",
  },
  social: {
    facebook: "https://www.facebook.com/Marvis.Mongolia",
    instagram: "https://www.instagram.com/marvis_mongolia/",
    website: "https://luscinia.mn/",
  },
  ubDistricts: [
    "Сүхбаатар дүүрэг",
    "Чингэлтэй дүүрэг",
    "Баянзүрх дүүрэг",
    "Хан-Уул дүүрэг",
    "Баянгол дүүрэг",
    "Сонгинохайрхан дүүрэг",
    "Орон нутаг",
  ],
  /**
   * Grounded in real luscinia.mn delivery_options:
   * - Ulaanbaatar standard: 9,000₮ (free >= 150,000₮)
   * - Songinokhairkhan / extended zone: 15,000₮ (free >= 200,000₮)
   * - Showroom pickup: 0₮
   * - Countryside transport drop-off: 15,000₮ (free city drop-off >= 200,000₮)
   */
  deliveryZones: [
    {
      id: "ub-central",
      title: "Улаанбаатар хот доторх үндсэн хүргэлт",
      fee: 9000,
      freeThreshold: 150000,
      eta: "Төлбөр баталгаажсанаас хойш 24–48 цагийн дотор",
      coverage: "СБД, ЧД, БЗД, ХУД, БГД-ийн төвийн бүс",
      note: "150,000₮ болон түүнээс дээш худалдан авалтад хот дотор ҮНЭГҮЙ хүргэнэ.",
    },
    {
      id: "ub-shd",
      title: "Сонгинохайрхан дүүрэг (алслагдсан бүс)",
      fee: 15000,
      freeThreshold: 200000,
      eta: "Төлбөр баталгаажсанаас хойш 24–48 цагийн дотор",
      coverage: "Сонгинохайрхан дүүрэг болон хотын захын бүс",
      note: "200,000₮ болон түүнээс дээш худалдан авалтад ҮНЭГҮЙ хүргэнэ.",
    },
    {
      id: "store-pickup",
      title: "Luscinia дэлгүүрээс өөрийн биеэр авах",
      fee: 0,
      freeThreshold: null,
      eta: "Захиалга баталгаажмагц дэлгүүр дээр бэлэн болно",
      coverage: "СБД 1-р хороо, The One Residence хотхон, 26Д байр, 1 тоот",
      note: "Хүргэлтийн төлбөргүй · Дэлгүүрээс зөвлөгөө авч биечлэн хүлээн авна.",
      isPickup: true,
    },
    {
      id: "countryside",
      title: "Орон нутгийн унаа / шуудангийн хүргэлт",
      fee: 15000,
      freeThreshold: 200000,
      eta: "Захиалга баталгаажсанаас хойш 1–2 хоногт орон нутгийн унаанд хүргэж өгнө",
      coverage: "21 аймгийн төв чиглэлийн унаа болон шуудан",
      note: "200,000₮+ захиалгад хотын унаанд хүргэж өгөх төлбөргүй (орон нутгийн тээврийг хүлээн авагч төлнө).",
    },
  ] as DeliveryZoneConfig[],
  orderStatuses: [
    {
      key: "pending_payment",
      label: "Төлбөр хүлээгдэж байна",
      description: "Захиалга бүртгэгдсэн · QPay эсвэл төлбөрийн баталгаажуулалт хүлээгдэж байна",
      step: 1,
    },
    {
      key: "payment_verified",
      label: "Төлбөр баталгаажсан",
      description: "Төлбөр баталгаажиж, eBarimt баримт болон хүргэлтийн хаягийг шалгаж байна",
      step: 2,
    },
    {
      key: "packing",
      label: "Савлаж бэлтгэж байна",
      description: "Luscinia ательегаас бүтээгдэхүүнийг нягтлан савлаж байна",
      step: 3,
    },
    {
      key: "out_for_delivery",
      label: "Хүргэлтэд гарсан",
      description: "Таны захиалга хүргэлтийн ажилтны хамт замдаа гарлаа",
      step: 4,
    },
    {
      key: "delivered",
      label: "Хүргэгдсэн",
      description: "Захиалга амжилттай хүлээлгэн өглөө",
      step: 5,
    },
    {
      key: "cancelled",
      label: "Цуцлагдсан",
      description: "Захиалга цуцлагдсан",
      step: 0,
    },
  ] as OrderStatusDefinition[],
  returnPolicyNote:
    "Гоо сайхан, амны хөндийн болон хувийн арчилгааны бүтээгдэхүүнийг эрүүл ахуйн стандартын дагуу битүүмжлэл задраагүй, анхны сав баглаа боодол бүрэн тохиолдолд 24 цагийн дотор 89003184 дугаараар холбогдон солиулах боломжтой.",
};

export function calculateDeliveryFee(zoneId: string, subtotal: number): number {
  const zone = LUSCINIA_CONFIG.deliveryZones.find((z) => z.id === zoneId);
  if (!zone) return subtotal >= 150000 ? 0 : 9000;
  if (zone.isPickup) return 0;
  if (zone.freeThreshold !== null && subtotal >= zone.freeThreshold) return 0;
  return zone.fee;
}

export function getOrderStatusDef(key: OrderStatusKey): OrderStatusDefinition {
  return (
    LUSCINIA_CONFIG.orderStatuses.find((s) => s.key === key) ||
    LUSCINIA_CONFIG.orderStatuses[0]
  );
}
