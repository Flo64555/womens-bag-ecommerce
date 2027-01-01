import { and, asc, desc, eq, ilike, isNull, lte, ne, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { addresses, cartItems, collections, orderItems, orders, paymentMethods, products, reviews, wishlistItems } from "@/db/schema";
import type { CartOwner } from "@/lib/auth";
import { ensureSeed } from "@/lib/seed";
import type { CartLine } from "@/lib/shop-config";

export type ProductFilters = {
  q?: string;
  category?: string;
  collection?: string;
  sort?: string;
  maxPrice?: number;
  onSale?: boolean;
  flash?: boolean;
  featured?: boolean;
  excludeId?: number;
  limit?: number;
};

// Condition SQL qui identifie le panier (utilisateur connecté ou visiteur anonyme).
export function cartWhere(owner: CartOwner): SQL | null {
  if (owner.userId) return eq(cartItems.userId, owner.userId);
  if (owner.visitorId) return and(eq(cartItems.visitorId, owner.visitorId), isNull(cartItems.userId)) ?? null;
  return null;
}

function sortFor(sort?: string) {
  switch (sort) {
    case "price-asc":
      return [asc(products.price)];
    case "price-desc":
      return [desc(products.price)];
    case "name":
      return [asc(products.name)];
    default:
      return [desc(products.createdAt), asc(products.id)];
  }
}

export async function listProducts(f: ProductFilters = {}) {
  await ensureSeed();
  const conditions: SQL[] = [];
  if (f.category) conditions.push(eq(products.category, f.category));
  if (f.collection) conditions.push(eq(products.collectionSlug, f.collection));
  if (f.q?.trim()) {
    const term = `%${f.q.trim()}%`;
    conditions.push(or(ilike(products.name, term), ilike(products.description, term), ilike(products.color, term), ilike(products.material, term))!);
  }
  if (f.maxPrice) conditions.push(lte(products.price, f.maxPrice));
  if (f.onSale) conditions.push(sql`${products.compareAtPrice} > ${products.price}`);
  if (f.flash) conditions.push(eq(products.isFlashSale, true));
  if (f.featured) conditions.push(eq(products.isFeatured, true));
  if (f.excludeId) conditions.push(ne(products.id, f.excludeId));

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  return db
    .select()
    .from(products)
    .where(whereClause)
    .orderBy(...sortFor(f.sort))
    .limit(f.limit ?? 200);
}

export async function getProductBySlug(slug: string) {
  await ensureSeed();
  const [row] = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return row ?? null;
}

export async function listCollections() {
  await ensureSeed();
  return db.select().from(collections).orderBy(asc(collections.sortOrder));
}

// productId absent => témoignages généraux de la marque.
export async function listReviews(productId?: number) {
  await ensureSeed();
  return db
    .select()
    .from(reviews)
    .where(productId ? eq(reviews.productId, productId) : isNull(reviews.productId))
    .orderBy(desc(reviews.createdAt))
    .limit(60);
}

export async function getCart(owner: CartOwner): Promise<CartLine[]> {
  const where = cartWhere(owner);
  if (!where) return [];
  await ensureSeed();
  const rows = await db
    .select({ id: cartItems.id, quantity: cartItems.quantity, product: products })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(where)
    .orderBy(asc(cartItems.id));
  return rows.map((r) => ({
    id: r.id,
    productId: r.product.id,
    slug: r.product.slug,
    name: r.product.name,
    price: r.product.price,
    imageUrl: r.product.imageUrl,
    color: r.product.color,
    quantity: r.quantity,
    stock: r.product.stock,
  }));
}

export async function getWishlistIds(userId: number) {
  const rows = await db.select({ productId: wishlistItems.productId }).from(wishlistItems).where(eq(wishlistItems.userId, userId));
  return rows.map((r) => r.productId);
}

export async function listWishlistProducts(userId: number) {
  await ensureSeed();
  const rows = await db
    .select({ product: products, addedAt: wishlistItems.createdAt })
    .from(wishlistItems)
    .innerJoin(products, eq(wishlistItems.productId, products.id))
    .where(eq(wishlistItems.userId, userId))
    .orderBy(desc(wishlistItems.createdAt));
  return rows.map((r) => r.product);
}

export function listOrdersForUser(userId: number) {
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

export async function getOrderByNumber(orderNumber: string) {
  const [order] = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  if (!order) return null;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id)).orderBy(asc(orderItems.id));
  return { ...order, items };
}

export function listAddresses(userId: number) {
  return db.select().from(addresses).where(eq(addresses.userId, userId)).orderBy(desc(addresses.isDefault), asc(addresses.id));
}

export function listPaymentMethods(userId: number) {
  return db.select().from(paymentMethods).where(eq(paymentMethods.userId, userId)).orderBy(desc(paymentMethods.isDefault), asc(paymentMethods.id));
}
