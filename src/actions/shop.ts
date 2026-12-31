"use server";

import { randomBytes } from "crypto";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, contactMessages, newsletterSubscribers, orderItems, orders, products, reviews } from "@/db/schema";
import { getCartOwner, getCurrentUser } from "@/lib/auth";
import { cartWhere, getCart } from "@/lib/data";
import {
  BIG_CITIES,
  CITIES,
  PAYMENT_METHODS,
  computeDeliveryFee,
  computeDiscount,
  normalizeCameroonPhone,
  type CartLine,
  type CheckoutInput,
} from "@/lib/shop-config";

type CartResult = { ok: boolean; lines: CartLine[]; error?: string };

export async function getCartAction(): Promise<CartLine[]> {
  return getCart(await getCartOwner(false));
}

export async function addToCartAction(productId: number, quantity = 1): Promise<CartResult> {
  const owner = await getCartOwner(true);
  const where = cartWhere(owner);
  const [product] = await db.select().from(products).where(eq(products.id, productId)).limit(1);
  if (!product || !where) return { ok: false, lines: await getCart(owner), error: "Produit introuvable." };
  if (product.stock <= 0) return { ok: false, lines: await getCart(owner), error: "Ce modèle est en rupture de stock." };
  const qty = Math.max(1, Math.min(10, Math.floor(quantity) || 1));
  const [existing] = await db
    .select()
    .from(cartItems)
    .where(and(where, eq(cartItems.productId, productId)))
    .limit(1);
  if (existing) {
    const next = Math.min(existing.quantity + qty, product.stock);
    await db.update(cartItems).set({ quantity: next }).where(eq(cartItems.id, existing.id));
  } else {
    await db.insert(cartItems).values({
      productId,
      quantity: Math.min(qty, product.stock),
      userId: owner.userId,
      visitorId: owner.userId ? null : owner.visitorId,
    });
  }
  return { ok: true, lines: await getCart(owner) };
}

export async function updateCartQtyAction(lineId: number, quantity: number): Promise<CartResult> {
  const owner = await getCartOwner(false);
  const where = cartWhere(owner);
  if (!where) return { ok: false, lines: [] };
  const [line] = await db
    .select({ id: cartItems.id, stock: products.stock })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(and(where, eq(cartItems.id, lineId)))
    .limit(1);
  if (!line) return { ok: false, lines: await getCart(owner), error: "Article introuvable." };
  if (quantity < 1) {
    await db.delete(cartItems).where(eq(cartItems.id, lineId));
  } else {
    await db.update(cartItems).set({ quantity: Math.min(Math.floor(quantity), line.stock) }).where(eq(cartItems.id, lineId));
  }
  return { ok: true, lines: await getCart(owner) };
}

export async function removeCartLineAction(lineId: number): Promise<CartResult> {
  return updateCartQtyAction(lineId, 0);
}

export async function placeOrderAction(input: CheckoutInput): Promise<{ ok: true; orderNumber: string } | { ok: false; error: string }> {
  const owner = await getCartOwner(false);
  const where = cartWhere(owner);
  const lines = await getCart(owner);
  if (!where || lines.length === 0) return { ok: false, error: "Votre panier est vide." };
  const user = await getCurrentUser();

  const email = (input.email ?? "").trim().toLowerCase();
  const fullName = (input.fullName ?? "").trim();
  const phone = normalizeCameroonPhone(input.phone ?? "");
  const city = (input.city ?? "").trim();
  const quartier = (input.quartier ?? "").trim();
  const addressLine = (input.addressLine ?? "").trim();
  const isPickup = input.deliveryMethod === "retrait";

  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: "Adresse e-mail invalide." };
  if (fullName.length < 3) return { ok: false, error: "Veuillez indiquer votre nom complet." };
  if (!phone) return { ok: false, error: "Numéro de téléphone invalide (format 6XX XXX XXX)." };
  if (!CITIES.includes(city)) return { ok: false, error: "Ville de livraison invalide." };
  if (isPickup && !BIG_CITIES.includes(city)) return { ok: false, error: "Le retrait en boutique est disponible à Douala et Yaoundé." };
  if (!isPickup && (quartier.length < 2 || addressLine.length < 5)) return { ok: false, error: "Renseignez votre quartier et votre adresse précise." };
  if (!(input.paymentMethod in PAYMENT_METHODS)) return { ok: false, error: "Mode de paiement invalide." };
  let paymentPhone: string | null = null;
  if (PAYMENT_METHODS[input.paymentMethod].needsPhone) {
    paymentPhone = normalizeCameroonPhone(input.paymentPhone ?? "");
    if (!paymentPhone) return { ok: false, error: "Numéro Mobile Money invalide (format 6XX XXX XXX)." };
  }
  for (const line of lines) {
    if (line.quantity > line.stock) return { ok: false, error: `Stock insuffisant pour « ${line.name} ».` };
  }

  // Les montants sont recalculés côté serveur : le client n'est jamais cru sur les prix.
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const discount = computeDiscount(input.promoCode, subtotal);
  if (discount.error) return { ok: false, error: discount.error };
  const afterDiscount = subtotal - discount.amount;
  const deliveryFee = computeDeliveryFee(city, input.deliveryMethod, afterDiscount);
  const total = afterDiscount + deliveryFee;
  // Numéro non devinable (32 bits d’aléa) : il donne accès à la page de confirmation des coordonnées du client.
  const orderNumber = `BS-${Date.now().toString(36).toUpperCase()}-${randomBytes(4).toString("hex").toUpperCase()}`;

  await db.transaction(async (tx) => {
    const [order] = await tx
      .insert(orders)
      .values({
        orderNumber,
        userId: user?.id ?? null,
        email,
        fullName,
        phone,
        city,
        quartier: isPickup ? "Retrait en boutique" : quartier,
        addressLine: isPickup ? "Retrait à la boutique de votre ville" : addressLine,
        deliveryMethod: input.deliveryMethod,
        paymentMethod: input.paymentMethod,
        paymentPhone,
        paymentStatus: input.paymentMethod === "cod" ? "pending" : "paid",
        status: "confirmed",
        subtotal,
        discount: discount.amount,
        deliveryFee,
        total,
        promoCode: discount.code,
        notes: (input.notes ?? "").trim().slice(0, 500) || null,
      })
      .returning({ id: orders.id });
    await tx.insert(orderItems).values(
      lines.map((l) => ({
        orderId: order.id,
        productId: l.productId,
        productName: l.name,
        productSlug: l.slug,
        imageUrl: l.imageUrl,
        unitPrice: l.price,
        quantity: l.quantity,
      })),
    );
    for (const l of lines) {
      await tx.update(products).set({ stock: sql`greatest(${products.stock} - ${l.quantity}, 0)` }).where(eq(products.id, l.productId));
    }
    await tx.delete(cartItems).where(where);
  });

  return { ok: true, orderNumber };
}

export async function submitReviewAction(input: {
  productId: number | null;
  authorName: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
}): Promise<{ ok: boolean; error?: string }> {
  const user = await getCurrentUser();
  const authorName = (input.authorName ?? "").trim();
  const comment = (input.comment ?? "").trim();
  const rating = Math.round(Number(input.rating));
  if (authorName.length < 2) return { ok: false, error: "Indiquez votre prénom ou pseudo." };
  if (!(rating >= 1 && rating <= 5)) return { ok: false, error: "Note invalide." };
  if (comment.length < 10 || comment.length > 800) return { ok: false, error: "Votre avis doit contenir entre 10 et 800 caractères." };
  await db.insert(reviews).values({
    productId: input.productId,
    userId: user?.id ?? null,
    authorName: authorName.slice(0, 120),
    city: (input.city ?? "").trim().slice(0, 80) || null,
    rating,
    title: (input.title ?? "").trim().slice(0, 160) || null,
    comment,
  });
  return { ok: true };
}

export async function subscribeNewsletterAction(email: string): Promise<{ ok: boolean; message: string }> {
  const clean = (email ?? "").trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(clean)) return { ok: false, message: "Adresse e-mail invalide." };
  await db.insert(newsletterSubscribers).values({ email: clean }).onConflictDoNothing();
  return { ok: true, message: "Merci ! Vous êtes inscrit(e) à notre newsletter." };
}

export async function sendContactAction(input: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim().toLowerCase();
  const message = (input.message ?? "").trim();
  if (name.length < 2) return { ok: false, error: "Indiquez votre nom." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: "Adresse e-mail invalide." };
  if (message.length < 10) return { ok: false, error: "Votre message est trop court." };
  await db.insert(contactMessages).values({
    name: name.slice(0, 120),
    email: email.slice(0, 190),
    phone: (input.phone ?? "").trim().slice(0, 30) || null,
    subject: (input.subject ?? "").trim().slice(0, 160) || "Demande générale",
    message: message.slice(0, 2000),
  });
  return { ok: true };
}
