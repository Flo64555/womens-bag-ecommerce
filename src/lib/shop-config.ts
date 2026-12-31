// Configuration partagée (serveur + client) : aucune dépendance serveur ici.

export const SITE = {
  name: "Bella Sacs",
  email: "contact@bellasacs.cm",
  phone: "+237 699 000 000",
  whatsapp: "https://wa.me/237699000000",
  hours: "Lundi au samedi, 9h – 19h",
  stores: [
    { city: "Douala", label: "Boutique Akwa", address: "Rue Joss, Akwa, Douala" },
    { city: "Yaoundé", label: "Boutique Bastos", address: "Quartier Bastos, Yaoundé" },
  ],
};

export const CATEGORIES = [
  { slug: "sacs-a-main", label: "Sacs à main" },
  { slug: "bandouliere", label: "Sacs bandoulière" },
  { slug: "pochettes", label: "Pochettes & soirée" },
  { slug: "cabas", label: "Cabas & raphia" },
];

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.label]));

export const CITIES = [
  "Douala",
  "Yaoundé",
  "Bafoussam",
  "Bamenda",
  "Garoua",
  "Maroua",
  "Ngaoundéré",
  "Bertoua",
  "Ebolowa",
  "Kribi",
  "Limbé",
  "Buea",
  "Edéa",
  "Foumban",
];

export const BIG_CITIES = ["Douala", "Yaoundé"];

export const PAYMENT_METHODS = {
  mtn_momo: { label: "MTN Mobile Money", short: "MTN MoMo", needsPhone: true },
  orange_money: { label: "Orange Money", short: "Orange Money", needsPhone: true },
  card: { label: "Carte bancaire (Visa / Mastercard)", short: "Carte bancaire", needsPhone: false },
  cod: { label: "Paiement à la livraison", short: "À la livraison", needsPhone: false },
} as const;

export type PaymentMethodKey = keyof typeof PAYMENT_METHODS;
export type DeliveryMethod = "domicile" | "retrait";

export const FREE_SHIPPING_FROM = 50000;

export function computeDeliveryFee(city: string, method: DeliveryMethod, amount: number) {
  if (method === "retrait") return 0;
  if (amount >= FREE_SHIPPING_FROM) return 0;
  return BIG_CITIES.includes(city) ? 1500 : 3500;
}

export const PROMO_CODES: Record<string, { label: string; percent?: number; fixed?: number; minSubtotal?: number }> = {
  BELLA10: { label: "-10 % sur votre panier", percent: 10 },
  BIENVENUE: { label: "-5 000 FCFA dès 25 000 FCFA d’achat", fixed: 5000, minSubtotal: 25000 },
};

export function computeDiscount(code: string | null | undefined, subtotal: number): { code: string | null; amount: number; error?: string } {
  const clean = (code ?? "").trim().toUpperCase();
  if (!clean) return { code: null, amount: 0 };
  const promo = PROMO_CODES[clean];
  if (!promo) return { code: null, amount: 0, error: "Code promo invalide." };
  if (promo.minSubtotal && subtotal < promo.minSubtotal) {
    return { code: null, amount: 0, error: `Minimum d’achat de ${formatFCFA(promo.minSubtotal)} requis pour ce code.` };
  }
  const amount = promo.percent ? Math.round((subtotal * promo.percent) / 100) : Math.min(promo.fixed ?? 0, subtotal);
  return { code: clean, amount };
}

export type CheckoutInput = {
  email: string;
  fullName: string;
  phone: string;
  city: string;
  quartier: string;
  addressLine: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethodKey;
  paymentPhone: string;
  promoCode: string;
  notes: string;
};

export type CartLine = {
  id: number;
  productId: number;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  color: string;
  quantity: number;
  stock: number;
};

export function formatFCFA(value: number) {
  return `${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")} FCFA`;
}

export function formatDate(value: Date | string) {
  return new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Douala" });
}

export function formatShortDate(value: Date | string) {
  return new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Douala" });
}

export function normalizeCameroonPhone(value: string): string | null {
  const digits = value.replace(/[\s.\-()]/g, "").replace(/^\+?237/, "");
  return /^6\d{8}$/.test(digits) ? digits : null;
}

export function averageRating(list: { rating: number }[]) {
  if (list.length === 0) return 0;
  return list.reduce((sum, r) => sum + r.rating, 0) / list.length;
}

// Suivi de commande : progression calculée depuis la date de commande (simulation de logistique).
export function orderSteps(createdAt: Date | string, paymentStatus: string) {
  const hours = (Date.now() - new Date(createdAt).getTime()) / 3_600_000;
  const steps = [
    { label: "Commande reçue", done: true },
    { label: paymentStatus === "paid" ? "Paiement confirmé" : "Paiement à la livraison", done: true },
    { label: "En préparation", done: hours >= 2 },
    { label: "Expédiée", done: hours >= 24 },
    { label: "Livrée", done: hours >= 72 },
  ];
  const currentIndex = steps.findIndex((s) => !s.done);
  return steps.map((s, i) => ({ ...s, current: i === currentIndex }));
}

export function orderStatusLabel(createdAt: Date | string, paymentStatus: string) {
  const current = orderSteps(createdAt, paymentStatus).find((s) => s.current);
  return current ? current.label : "Livrée";
}

export function paymentLabel(key: string) {
  return (PAYMENT_METHODS as Record<string, { label: string }>)[key]?.label ?? key;
}

// Fin de la journée (fuseau Afrique/Douala, UTC+1) : sert de fin de compte à rebours flash.
export function endOfTodayDouala(): string {
  const offset = 60 * 60 * 1000;
  const shifted = new Date(Date.now() + offset);
  shifted.setUTCHours(23, 59, 59, 999);
  return new Date(shifted.getTime() - offset).toISOString();
}
