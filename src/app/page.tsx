import Link from "next/link";
import { ArrowRight, Quote, RotateCcw, ShieldCheck, Smartphone, Truck } from "lucide-react";
import { ProductCard } from "@/components/shop";
import { SectionTitle, Stars } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getWishlistIds, listCollections, listProducts, listReviews } from "@/lib/data";
import { averageRating } from "@/lib/shop-config";

export const dynamic = "force-dynamic";

const HERO_IMAGE = "https://images.pexels.com/photos/1427701/pexels-photo-1427701.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";

const PROMISES = [
  { icon: Truck, title: "Livraison partout au Cameroun", text: "24 à 48 h à Douala et Yaoundé" },
  { icon: Smartphone, title: "MTN MoMo & Orange Money", text: "Payez depuis votre téléphone" },
  { icon: RotateCcw, title: "Retours sous 7 jours", text: "Échange simple et remboursement" },
  { icon: ShieldCheck, title: "Commande sécurisée", text: "Données protégées, conformes au RGPD" },
];

export default async function HomePage() {
  const [collections, featured, testimonials, user] = await Promise.all([
    listCollections(),
    listProducts({ featured: true, limit: 6 }),
    listReviews(),
    getCurrentUser(),
  ]);
  const saved = new Set<number>(user ? await getWishlistIds(user.id) : []);
  const avg = averageRating(testimonials);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <img src={HERO_IMAGE} alt="Femme élégante portant un sac en cuir dans la ville" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/55 to-transparent" />
        <div className="mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Nouvelle collection · Douala et Yaoundé</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-tight text-white sm:text-6xl">Le sac qui vous ressemble.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Sacs à main, bandoulières, pochettes de soirée et cabas en raphia : des modèles pensés pour la femme camerounaise d’aujourd’hui, livrés partout au Cameroun.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/boutique" className="btn-primary px-6 py-3.5">
              Découvrir la boutique <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/promotions" className="btn-outline border-white/40 bg-white/10 px-6 py-3.5 text-white hover:bg-white hover:text-ink">
              Ventes flash
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {PROMISES.map((p) => (
            <div key={p.title} className="flex items-start gap-3">
              <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-semibold text-ink">{p.title}</p>
                <p className="text-xs text-stone-500">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Collections" title="Explorez nos univers" href="/boutique#collections" linkLabel="Voir toutes les collections" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {collections.map((c) => (
            <Link key={c.slug} href={`/boutique?collection=${c.slug}#resultats`} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-200">
              <img src={c.imageUrl} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-lg leading-tight text-white">{c.name}</p>
                <p className="mt-1 text-xs text-white/75">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Coups de cœur" title="Les favorites de la semaine" href="/boutique" linkLabel="Tout voir" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} saved={saved.has(p.id)} />
          ))}
        </div>
      </section>

      <section className="bg-brand text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="eyebrow !text-gold">Notre histoire</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight">Un sac, une histoire, une femme.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/85">
              Bella Sacs est née d’une envie simple : offrir aux Camerounaises des sacs beaux, solides et accessibles, qui racontent nos savoir-faire, du raphia au wax.
            </p>
            <Link href="/a-propos" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-gold">
              Lire notre histoire <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <img src="https://images.pexels.com/photos/8396312/pexels-photo-8396312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200" alt="Cliente qui choisit un sac en boutique" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Avis clients" title="Elles nous font confiance" href="/avis" linkLabel={`Tous les avis (${testimonials.length})`} />
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-stone-600">
          <Stars value={avg} className="h-5 w-5" />
          <span>
            {avg.toFixed(1)} / 5 sur {testimonials.length} avis
          </span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <figure key={t.id} className="card flex flex-col p-6">
              <Quote className="h-6 w-6 text-gold" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-stone-700">{t.comment}</blockquote>
              <figcaption className="mt-5 text-xs font-semibold text-ink">
                {t.authorName} <span className="font-normal text-stone-500">· {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
