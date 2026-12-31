"use server";

import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { addresses, cartItems, paymentMethods, users, wishlistItems } from "@/db/schema";
import { createSession, destroySession, getCurrentUser, getVisitorId, hashPassword, verifyPassword } from "@/lib/auth";
import { normalizeCameroonPhone } from "@/lib/shop-config";

type Result = { ok: boolean; error?: string };

const clean = (value?: string | null) => (value ?? "").trim() || null;

// Fusionne le panier invité dans le panier du compte à la connexion / inscription.
async function mergeGuestCart(userId: number) {
  const visitorId = await getVisitorId(false);
  if (!visitorId) return;
  const guestLines = await db
    .select()
    .from(cartItems)
    .where(and(eq(cartItems.visitorId, visitorId), isNull(cartItems.userId)));
  for (const line of guestLines) {
    const [existing] = await db
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.userId, userId), eq(cartItems.productId, line.productId)))
      .limit(1);
    if (existing) {
      await db.update(cartItems).set({ quantity: sql`${cartItems.quantity} + ${line.quantity}` }).where(eq(cartItems.id, existing.id));
      await db.delete(cartItems).where(eq(cartItems.id, line.id));
    } else {
      await db.update(cartItems).set({ userId, visitorId: null }).where(eq(cartItems.id, line.id));
    }
  }
}

export async function registerAction(input: { fullName: string; email: string; password: string; phone: string; city: string }): Promise<Result> {
  const fullName = (input.fullName ?? "").trim();
  const email = (input.email ?? "").trim().toLowerCase();
  if (fullName.length < 2) return { ok: false, error: "Veuillez indiquer votre nom complet." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: "Adresse e-mail invalide." };
  if ((input.password ?? "").length < 8) return { ok: false, error: "Le mot de passe doit contenir au moins 8 caractères." };
  const phone = (input.phone ?? "").trim() ? normalizeCameroonPhone(input.phone) : null;
  if ((input.phone ?? "").trim() && !phone) return { ok: false, error: "Numéro de téléphone invalide (format 6XX XXX XXX)." };
  const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (existing[0]) return { ok: false, error: "Un compte existe déjà avec cet e-mail. Connectez-vous." };
  const [created] = await db
    .insert(users)
    .values({ fullName, email, passwordHash: await hashPassword(input.password), phone, city: clean(input.city) })
    .returning({ id: users.id });
  await mergeGuestCart(created.id);
  await createSession(created.id);
  return { ok: true };
}

export async function loginAction(input: { email: string; password: string }): Promise<Result> {
  const email = (input.email ?? "").trim().toLowerCase();
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!user || !(await verifyPassword(input.password ?? "", user.passwordHash))) {
    return { ok: false, error: "E-mail ou mot de passe incorrect." };
  }
  await mergeGuestCart(user.id);
  await createSession(user.id);
  return { ok: true };
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function updateProfileAction(input: { fullName: string; phone: string; city: string }): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Votre session a expiré. Reconnectez-vous." };
  const fullName = (input.fullName ?? "").trim();
  if (fullName.length < 2) return { ok: false, error: "Le nom complet est obligatoire." };
  const phone = (input.phone ?? "").trim() ? normalizeCameroonPhone(input.phone) : null;
  if ((input.phone ?? "").trim() && !phone) return { ok: false, error: "Numéro invalide (format 6XX XXX XXX)." };
  await db.update(users).set({ fullName, phone, city: clean(input.city) }).where(eq(users.id, user.id));
  return { ok: true };
}

export async function changePasswordAction(input: { current: string; next: string }): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Votre session a expiré." };
  const [row] = await db.select().from(users).where(eq(users.id, user.id)).limit(1);
  if (!row || !(await verifyPassword(input.current ?? "", row.passwordHash))) return { ok: false, error: "Mot de passe actuel incorrect." };
  if ((input.next ?? "").length < 8) return { ok: false, error: "Le nouveau mot de passe doit contenir au moins 8 caractères." };
  await db.update(users).set({ passwordHash: await hashPassword(input.next) }).where(eq(users.id, user.id));
  return { ok: true };
}

// Droit à l’effacement (RGPD) : supprime le compte ; les commandes restent anonymisées pour la comptabilité.
export async function deleteAccountAction(password: string): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Votre session a expiré." };
  const [row] = await db.select().from(users).where(eq(users.id, user.id)).limit(1);
  if (!row || !(await verifyPassword(password ?? "", row.passwordHash))) return { ok: false, error: "Mot de passe incorrect." };
  await db.delete(users).where(eq(users.id, user.id));
  await destroySession();
  redirect("/?compte=supprime");
}

export async function toggleWishlistAction(productId: number): Promise<{ ok: boolean; saved?: boolean; requiresLogin?: boolean }> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, requiresLogin: true };
  const [existing] = await db
    .select()
    .from(wishlistItems)
    .where(and(eq(wishlistItems.userId, user.id), eq(wishlistItems.productId, productId)))
    .limit(1);
  if (existing) {
    await db.delete(wishlistItems).where(eq(wishlistItems.id, existing.id));
    return { ok: true, saved: false };
  }
  await db.insert(wishlistItems).values({ userId: user.id, productId });
  return { ok: true, saved: true };
}

export async function saveAddressAction(input: {
  id?: number;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  quartier: string;
  addressLine: string;
  isDefault: boolean;
}): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Connectez-vous pour gérer vos adresses." };
  const phone = normalizeCameroonPhone(input.phone ?? "");
  const values = {
    label: (input.label ?? "").trim().slice(0, 60) || "Adresse",
    fullName: (input.fullName ?? "").trim(),
    phone: phone ?? "",
    city: (input.city ?? "").trim(),
    quartier: (input.quartier ?? "").trim(),
    addressLine: (input.addressLine ?? "").trim(),
  };
  if (values.fullName.length < 3) return { ok: false, error: "Nom complet requis." };
  if (!phone) return { ok: false, error: "Numéro de téléphone invalide (format 6XX XXX XXX)." };
  if (!values.city || values.quartier.length < 2 || values.addressLine.length < 5) {
    return { ok: false, error: "Ville, quartier et adresse précise sont obligatoires." };
  }
  const existing = await db.select({ id: addresses.id }).from(addresses).where(eq(addresses.userId, user.id));
  if (input.isDefault) await db.update(addresses).set({ isDefault: false }).where(eq(addresses.userId, user.id));
  if (input.id) {
    await db
      .update(addresses)
      .set(input.isDefault ? { ...values, isDefault: true } : values)
      .where(and(eq(addresses.id, input.id), eq(addresses.userId, user.id)));
  } else {
    await db.insert(addresses).values({ ...values, userId: user.id, isDefault: input.isDefault || existing.length === 0 });
  }
  return { ok: true };
}

export async function deleteAddressAction(id: number): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Session expirée." };
  await db.delete(addresses).where(and(eq(addresses.id, id), eq(addresses.userId, user.id)));
  const remaining = await db.select().from(addresses).where(eq(addresses.userId, user.id)).orderBy(desc(addresses.id));
  if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
    await db.update(addresses).set({ isDefault: true }).where(eq(addresses.id, remaining[0].id));
  }
  return { ok: true };
}

export async function savePaymentMethodAction(input: {
  type: "mtn_momo" | "orange_money" | "card";
  phone?: string;
  cardNumber?: string;
  cardExpiry?: string;
  holderName?: string;
}): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Connectez-vous pour enregistrer un moyen de paiement." };
  let values: { type: string; label: string; phone: string | null; cardBrand: string | null; cardLast4: string | null; cardExpiry: string | null; holderName: string | null };
  if (input.type === "card") {
    // Seuls la marque, les 4 derniers chiffres et l’expiration sont conservés (jamais le numéro complet).
    const digits = (input.cardNumber ?? "").replace(/\D/g, "");
    const expiry = (input.cardExpiry ?? "").trim();
    if (digits.length < 12 || digits.length > 19) return { ok: false, error: "Numéro de carte invalide." };
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return { ok: false, error: "Date d’expiration invalide (format MM/AA)." };
    const brand = digits.startsWith("4") ? "Visa" : /^5[1-5]/.test(digits) ? "Mastercard" : "Carte";
    values = {
      type: "card",
      label: `${brand} •••• ${digits.slice(-4)}`,
      phone: null,
      cardBrand: brand,
      cardLast4: digits.slice(-4),
      cardExpiry: expiry,
      holderName: (input.holderName ?? "").trim().slice(0, 120) || null,
    };
  } else {
    const phone = normalizeCameroonPhone(input.phone ?? "");
    if (!phone) return { ok: false, error: "Numéro Mobile Money invalide (format 6XX XXX XXX)." };
    const name = input.type === "mtn_momo" ? "MTN MoMo" : "Orange Money";
    values = { type: input.type, label: `${name} • ${phone}`, phone, cardBrand: null, cardLast4: null, cardExpiry: null, holderName: null };
  }
  const existing = await db.select({ id: paymentMethods.id }).from(paymentMethods).where(eq(paymentMethods.userId, user.id));
  await db.insert(paymentMethods).values({ ...values, userId: user.id, isDefault: existing.length === 0 });
  return { ok: true };
}

export async function deletePaymentMethodAction(id: number): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Session expirée." };
  await db.delete(paymentMethods).where(and(eq(paymentMethods.id, id), eq(paymentMethods.userId, user.id)));
  const remaining = await db.select().from(paymentMethods).where(eq(paymentMethods.userId, user.id)).orderBy(desc(paymentMethods.id));
  if (remaining.length > 0 && !remaining.some((m) => m.isDefault)) {
    await db.update(paymentMethods).set({ isDefault: true }).where(eq(paymentMethods.id, remaining[0].id));
  }
  return { ok: true };
}

export async function setDefaultPaymentMethodAction(id: number): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Session expirée." };
  await db.update(paymentMethods).set({ isDefault: false }).where(eq(paymentMethods.userId, user.id));
  await db.update(paymentMethods).set({ isDefault: true }).where(and(eq(paymentMethods.id, id), eq(paymentMethods.userId, user.id)));
  return { ok: true };
}
