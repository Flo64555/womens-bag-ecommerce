import { sql } from "drizzle-orm";
import { db } from "@/db";
import { collections, products, reviews } from "@/db/schema";

// Photos d'illustration (Pexels) et visuels wax générés pour la collection Wax Héritage.
const img = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800`;
const WAX_CABAS = "/images/products/wax-cabas.jpg";
const WAX_POCHETTE = "/images/products/wax-pochette.jpg";

export const SEED_COLLECTIONS: (typeof collections.$inferInsert)[] = [
  { slug: "cuir-essentiel", name: "Cuir Essentiel", tagline: "Des classiques qui durent", description: "Des sacs structurés en cuir, pensés pour la femme active qui allie élégance et praticité.", imageUrl: img(21897132), sortOrder: 1 },
  { slug: "raphia-nature", name: "Raphia Nature", tagline: "Le savoir-faire des mains", description: "Cabas et sacs en raphia tressé à la main, légers et colorés, idéals pour la saison chaude.", imageUrl: img(31884285), sortOrder: 2 },
  { slug: "soiree-or", name: "Soirée Or", tagline: "Briller avec délicatesse", description: "Pochettes et sacs de soirée aux finitions dorées et aux textures raffinées.", imageUrl: img(38903744), sortOrder: 3 },
  { slug: "quotidien-urbain", name: "Quotidien Urbain", tagline: "Du bureau au marché", description: "Bandoulières et cabas pratiques, avec les poches qu’il faut pour la vie de la ville.", imageUrl: img(14455755), sortOrder: 4 },
  { slug: "wax-heritage", name: "Wax Héritage", tagline: "Les couleurs de l’Afrique", description: "Des pièces uniques en tissu wax, confectionnées par nos couturières, qui célèbrent les motifs africains.", imageUrl: WAX_CABAS, sortOrder: 5 },
];

export const SEED_PRODUCTS: (typeof products.$inferInsert)[] = [
  // Cuir Essentiel
  { slug: "sac-bonanjo", name: "Sac Bonanjo", description: "Sac à main structuré en cuir de vachette, fermeture magnétique et double poignée. Le compagnon idéal des journées de bureau.", category: "sacs-a-main", collectionSlug: "cuir-essentiel", price: 38500, compareAtPrice: 45000, imageUrl: img(35324419), color: "Marron cognac", material: "Cuir de vachette", dimensions: "30 x 22 x 12 cm", stock: 12, isFeatured: true, isNew: true },
  { slug: "sac-bastos", name: "Sac Bastos", description: "Sac porté épaule en cuir lisse, bandoulière réglable et intérieur doublé avec deux compartiments zippés.", category: "bandouliere", collectionSlug: "cuir-essentiel", price: 42000, compareAtPrice: null, imageUrl: img(7953286), color: "Rouge & noir", material: "Cuir lisse", dimensions: "28 x 20 x 10 cm", stock: 8, isFeatured: true },
  { slug: "sac-akwa-prestige", name: "Sac Akwa Prestige", description: "Grand sac à main en cuir grainé, finitions dorées et doublure en suédine. Pensé pour les soirées et les rendez-vous d’affaires.", category: "sacs-a-main", collectionSlug: "cuir-essentiel", price: 55000, compareAtPrice: 62000, imageUrl: img(21897127), color: "Noir", material: "Cuir grainé, doublure suédine", dimensions: "32 x 24 x 12 cm", stock: 5, isFeatured: true },
  { slug: "sac-bonaberi-bleu", name: "Sac Bonabéri Bleu", description: "Sac à main bleu océan au design épuré, anse courte et rabat magnétique.", category: "sacs-a-main", collectionSlug: "cuir-essentiel", price: 33000, compareAtPrice: null, imageUrl: img(34316381), color: "Bleu océan", material: "Simili cuir premium", dimensions: "26 x 18 x 9 cm", stock: 9, isNew: true },
  { slug: "sac-rose-croco", name: "Sac Rose Croco", description: "Sac à main en cuir façon crocodile rose poudré. Une pièce audacieuse pour sublimer vos tenues.", category: "sacs-a-main", collectionSlug: "cuir-essentiel", price: 36000, compareAtPrice: 40000, imageUrl: img(20086706), color: "Rose poudré", material: "Cuir façon crocodile", dimensions: "27 x 19 x 10 cm", stock: 6, isFlashSale: true },
  // Raphia Nature
  { slug: "cabas-raphia-limbe", name: "Cabas Raphia Limbé", description: "Grand cabas en raphia tressé à la main, anses en cuir et doublure en coton. Léger, pour le marché comme pour la plage.", category: "cabas", collectionSlug: "raphia-nature", price: 15000, compareAtPrice: 18000, imageUrl: img(31884285), color: "Naturel", material: "Raphia tressé main, anses cuir", dimensions: "42 x 34 x 14 cm", stock: 20, isFeatured: true },
  { slug: "panier-raphia-kribi", name: "Panier Raphia Kribi", description: "Panier rond en raphia avec couvercle et bandoulière amovible. Un accessoire estival qui apporte de la couleur.", category: "cabas", collectionSlug: "raphia-nature", price: 22500, compareAtPrice: null, imageUrl: img(17504051), color: "Beige naturel", material: "Raphia tressé", dimensions: "25 x 25 x 12 cm", stock: 14 },
  { slug: "sac-raphia-ebolowa", name: "Sac Raphia Ebolowa", description: "Sac bandoulière en raphia avec liseré en cuir et fermeture à bouton pression.", category: "bandouliere", collectionSlug: "raphia-nature", price: 19000, compareAtPrice: 21000, imageUrl: img(32720424), color: "Brun naturel", material: "Raphia, liseré cuir", dimensions: "24 x 18 x 8 cm", stock: 11, isFlashSale: true },
  { slug: "sac-paille-mokolo", name: "Sac Paille Mokolo", description: "Sac en paille tressée à motif géométrique, anses courtes et intérieur en coton. Inspiré des marchés du Nord.", category: "cabas", collectionSlug: "raphia-nature", price: 17500, compareAtPrice: null, imageUrl: img(30471937), color: "Paille & brun", material: "Paille tressée, doublure coton", dimensions: "30 x 20 x 10 cm", stock: 10 },
  // Soirée Or
  { slug: "pochette-bonapriso", name: "Pochette Bonapriso", description: "Pochette tressée noire avec chaîne dorée amovible, idéale pour les dîners et les cérémonies.", category: "pochettes", collectionSlug: "soiree-or", price: 16500, compareAtPrice: null, imageUrl: img(38903744), color: "Noir", material: "Tressage synthétique, chaîne dorée", dimensions: "24 x 14 x 4 cm", stock: 15, isFeatured: true },
  { slug: "clutch-deido-or", name: "Clutch Deido Or", description: "Clutch métallisée dorée à fermeture aimantée et finitions brillantes. Une touche de lumière pour vos soirées.", category: "pochettes", collectionSlug: "soiree-or", price: 21000, compareAtPrice: 26000, imageUrl: img(39430365), color: "Or", material: "Métal doré", dimensions: "26 x 15 x 3 cm", stock: 7, isFlashSale: true },
  { slug: "sac-soiree-elig-essono", name: "Sac Soirée Elig-Essono", description: "Mini sac du soir en cuir souple avec chaîne d’épaule dorée et détail en strass.", category: "pochettes", collectionSlug: "soiree-or", price: 29500, compareAtPrice: null, imageUrl: img(38093983), color: "Bordeaux", material: "Cuir souple, strass", dimensions: "20 x 12 x 6 cm", stock: 6, isNew: true },
  { slug: "pochette-makepe", name: "Pochette Makepe Noire", description: "Pochette élégante en simili cuir noir, avec compartiment cartes et poignée main.", category: "pochettes", collectionSlug: "soiree-or", price: 14000, compareAtPrice: null, imageUrl: img(40935300), color: "Noir", material: "Simili cuir", dimensions: "22 x 13 x 3 cm", stock: 18 },
  // Quotidien Urbain
  { slug: "sac-ndokoti", name: "Sac Ndokoti", description: "Sac bandoulière du quotidien en simili cuir, plusieurs poches organisées et bandoulière réglable.", category: "bandouliere", collectionSlug: "quotidien-urbain", price: 26000, compareAtPrice: 30000, imageUrl: img(14455755), color: "Marron", material: "Simili cuir", dimensions: "28 x 22 x 9 cm", stock: 13, isFeatured: true, isFlashSale: true },
  { slug: "sac-mvog-ada", name: "Sac Mvog-Ada", description: "Sac bandoulière compact avec fermeture zippée et poche extérieure pratique pour votre téléphone.", category: "bandouliere", collectionSlug: "quotidien-urbain", price: 18900, compareAtPrice: null, imageUrl: img(5356655), color: "Beige", material: "Toile enduite", dimensions: "22 x 16 x 7 cm", stock: 16, isNew: true },
  { slug: "cabas-bepanda", name: "Cabas Bepanda", description: "Cabas en cuir souple à doublure imprimée, parfait pour le travail comme pour les courses.", category: "cabas", collectionSlug: "quotidien-urbain", price: 21500, compareAtPrice: null, imageUrl: img(1427701), color: "Caramel", material: "Cuir souple, doublure imprimée", dimensions: "38 x 28 x 12 cm", stock: 9 },
  // Wax Héritage
  { slug: "cabas-wax-bamenda", name: "Cabas Wax Bamenda", description: "Cabas en tissu wax imprimé et cuir, confectionné par nos couturières de Bamenda. Chaque motif est unique.", category: "cabas", collectionSlug: "wax-heritage", price: 19500, compareAtPrice: null, imageUrl: WAX_CABAS, color: "Wax multicolore", material: "Tissu wax, cuir", dimensions: "36 x 28 x 12 cm", stock: 12, isFeatured: true, isNew: true },
  { slug: "pochette-wax-foumban", name: "Pochette Wax Foumban", description: "Pochette en wax aux motifs graphiques et fermeture zippée, un clin d’œil à l’artisanat de l’Ouest.", category: "pochettes", collectionSlug: "wax-heritage", price: 12500, compareAtPrice: null, imageUrl: WAX_POCHETTE, color: "Wax jaune & bleu", material: "Tissu wax", dimensions: "22 x 14 x 4 cm", stock: 20, isNew: true },
];

export const SEED_REVIEWS: { productSlug: string | null; authorName: string; city: string; rating: number; title: string; comment: string }[] = [
  { productSlug: null, authorName: "Marie-Claire N.", city: "Douala", rating: 5, title: "Qualité remarquable", comment: "Commande passée un lundi, reçue le mercredi à Bonanjo. Le cuir est souple et les finitions impeccables. Je recommande !" },
  { productSlug: null, authorName: "Aïcha B.", city: "Yaoundé", rating: 5, title: "Paiement MoMo très simple", comment: "J’ai payé avec MTN MoMo en deux clics. Le suivi de ma commande est clair et le livreur m’a appelée avant de passer." },
  { productSlug: null, authorName: "Brigitte M.", city: "Bafoussam", rating: 4, title: "Belles pièces, livraison rapide", comment: "Le cabas en raphia est exactement comme sur les photos. Livraison en 3 jours à Bafoussam, très satisfaite." },
  { productSlug: null, authorName: "Christelle E.", city: "Bamenda", rating: 5, title: "Le wax est magnifique", comment: "Le cabas wax a fait sensation à mon mariage. Des motifs uniques et une couture très soignée." },
  { productSlug: null, authorName: "Josiane T.", city: "Kribi", rating: 5, title: "Service client à l’écoute", comment: "J’avais une question sur la taille. L’équipe m’a répondu sur WhatsApp en moins d’une heure. Merci !" },
  { productSlug: null, authorName: "Arlette K.", city: "Garoua", rating: 4, title: "Très élégant", comment: "Sac bien construit, pratique au quotidien. J’aimerais davantage de coloris pour la collection raphia." },
  { productSlug: "sac-bonanjo", authorName: "Nadège F.", city: "Douala", rating: 5, title: "Mon sac du bureau", comment: "Spacieux, structuré et élégant. Il tient parfaitement mes dossiers et mon ordinateur portable." },
  { productSlug: "sac-bonanjo", authorName: "Sandrine M.", city: "Yaoundé", rating: 4, title: "Très bon rapport qualité-prix", comment: "Le cuir sent bon et la fermeture magnétique est solide. Léger bémol : la bandoulière pourrait être plus longue." },
  { productSlug: "cabas-raphia-limbe", authorName: "Ruth A.", city: "Limbé", rating: 5, title: "Parfait pour la plage", comment: "Léger, solide et joli. Les anses en cuir tiennent très bien même chargées de courses." },
  { productSlug: "pochette-bonapriso", authorName: "Estelle D.", city: "Douala", rating: 5, title: "Idéale pour les soirées", comment: "Discrète et chic. La chaîne dorée se détache facilement quand on veut une pochette à main." },
];

let ready = false;

// Insère le catalogue de démonstration au premier accès (verrou pour éviter les doublons en concurrence).
export async function ensureSeed() {
  if (ready) return;
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(products);
  if (count === 0) {
    await db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(424242)`);
      const [{ count: again }] = await tx.select({ count: sql<number>`count(*)::int` }).from(products);
      if (again > 0) return;
      await tx.insert(collections).values(SEED_COLLECTIONS);
      const inserted = await tx.insert(products).values(SEED_PRODUCTS).returning({ id: products.id, slug: products.slug });
      const idBySlug = new Map(inserted.map((r) => [r.slug, r.id]));
      await tx.insert(reviews).values(
        SEED_REVIEWS.map((r) => ({
          productId: r.productSlug ? (idBySlug.get(r.productSlug) ?? null) : null,
          authorName: r.authorName,
          city: r.city,
          rating: r.rating,
          title: r.title,
          comment: r.comment,
        })),
      );
    });
  }
  ready = true;
}
