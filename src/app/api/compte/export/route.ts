import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { addresses, orderItems, orders, paymentMethods, reviews, wishlistItems } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Droit d’accès et de portabilité (RGPD) : export JSON de toutes les données du compte.
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Non authentifié." }, { status: 401 });

  const [userOrders, userAddresses, userMethods, wishlist, userReviews] = await Promise.all([
    db.select().from(orders).where(eq(orders.userId, user.id)),
    db.select().from(addresses).where(eq(addresses.userId, user.id)),
    db
      .select({
        type: paymentMethods.type,
        label: paymentMethods.label,
        cardBrand: paymentMethods.cardBrand,
        cardLast4: paymentMethods.cardLast4,
        cardExpiry: paymentMethods.cardExpiry,
        createdAt: paymentMethods.createdAt,
      })
      .from(paymentMethods)
      .where(eq(paymentMethods.userId, user.id)),
    db.select({ productId: wishlistItems.productId, createdAt: wishlistItems.createdAt }).from(wishlistItems).where(eq(wishlistItems.userId, user.id)),
    db
      .select({ productId: reviews.productId, rating: reviews.rating, title: reviews.title, comment: reviews.comment, createdAt: reviews.createdAt })
      .from(reviews)
      .where(eq(reviews.userId, user.id)),
  ]);

  const items = userOrders.length > 0 ? await db.select().from(orderItems).where(inArray(orderItems.orderId, userOrders.map((o) => o.id))) : [];

  const payload = {
    exporteLe: new Date().toISOString(),
    profil: { nom: user.fullName, email: user.email, telephone: user.phone, ville: user.city, membreDepuis: user.createdAt },
    adresses: userAddresses.map((a) => ({ libelle: a.label, nom: a.fullName, telephone: a.phone, ville: a.city, quartier: a.quartier, adresse: a.addressLine, parDefaut: a.isDefault })),
    moyensDePaiement: userMethods,
    commandes: userOrders.map((o) => ({
      numero: o.orderNumber,
      date: o.createdAt,
      ville: o.city,
      quartier: o.quartier,
      adresse: o.addressLine,
      livraison: o.deliveryMethod,
      paiement: o.paymentMethod,
      statutPaiement: o.paymentStatus,
      sousTotal: o.subtotal,
      reduction: o.discount,
      fraisLivraison: o.deliveryFee,
      total: o.total,
      articles: items.filter((i) => i.orderId === o.id).map((i) => ({ produit: i.productName, quantite: i.quantity, prixUnitaire: i.unitPrice })),
    })),
    listeDEnvies: wishlist,
    avis: userReviews,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mes-donnees-bella-sacs.json"',
    },
  });
}
