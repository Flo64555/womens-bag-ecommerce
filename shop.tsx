"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { submitReviewAction } from "@/actions/shop";
import { toggleWishlistAction } from "@/actions/user";
import { useCart } from "@/components/cart";
import { Stars } from "@/components/ui";
import { averageRating, CATEGORY_LABEL, formatFCFA, formatShortDate } from "@/lib/shop-config";

export type ProductCardData = {
  id: number;
  slug: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  imageUrl: string;
  category: string;
  color: string;
  stock: number;
  isNew: boolean;
  isFlashSale: boolean;
};

export function ProductCard({ product, saved = false }: { product: ProductCardData; saved?: boolean }) {
  const { addItem } = useCart();
  const compare = product.compareAtPrice ?? 0;
  const onSale = compare > product.price;
  const percent = onSale ? Math.round(100 - (product.price * 100) / compare) : 0;
  return (
    <article className="group relative flex flex-col">
      <Link href={`/produit/${product.slug}`} className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100">
        <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {onSale && <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">-{percent} %</span>}
          {product.isNew && <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink">Nouveau</span>}
          {product.isFlashSale && <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] font-semibold text-ink">Vente flash</span>}
        </div>
      </Link>
      <div className="absolute right-3 top-3">
        <WishlistButton productId={product.id} initialSaved={saved} />
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] uppercase tracking-wider text-stone-500">
          {CATEGORY_LABEL[product.category] ?? "Sac"} · {product.color}
        </p>
        <Link href={`/produit/${product.slug}`} className="mt-1 font-medium leading-snug text-ink hover:text-brand">
          {product.name}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-semibold text-ink">{formatFCFA(product.price)}</span>
            {onSale && <span className="text-xs text-stone-400 line-through">{formatFCFA(compare)}</span>}
          </div>
          <button
            type="button"
            onClick={() => addItem(product.id)}
            disabled={product.stock <= 0}
            className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand disabled:bg-stone-300"
          >
            {product.stock <= 0 ? "Épuisé" : "Ajouter"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function WishlistButton({ productId, initialSaved = false, className = "" }: { productId: number; initialSaved?: boolean; className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [saved, setSaved] = useState(initialSaved);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setSaved(initialSaved);
  }, [initialSaved]);

  const toggle = async () => {
    setBusy(true);
    const res = await toggleWishlistAction(productId);
    setBusy(false);
    if (res.requiresLogin) {
      router.push(`/connexion?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (res.ok) {
      setSaved(Boolean(res.saved));
      router.refresh();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-label={saved ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-pressed={saved}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow transition hover:scale-110 disabled:opacity-60 ${className}`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-brand text-brand" : "text-ink"}`} />
    </button>
  );
}

export function AddToCartForm({ productId, stock }: { productId: number; stock: number }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const soldOut = stock <= 0;
  const maxQty = Math.max(1, Math.min(stock, 10));

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-full border border-stone-300 bg-white">
        <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuer" className="px-4 py-3">
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-10 text-center font-medium">{qty}</span>
        <button type="button" onClick={() => setQty((q) => Math.min(maxQty, q + 1))} aria-label="Augmenter" className="px-4 py-3">
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <button
        type="button"
        disabled={soldOut || busy}
        onClick={async () => {
          setBusy(true);
          await addItem(productId, qty);
          setBusy(false);
        }}
        className="btn-primary flex-1 py-3.5 sm:flex-none sm:px-8"
      >
        <ShoppingBag className="h-4 w-4" />
        {soldOut ? "Rupture de stock" : busy ? "Ajout…" : "Ajouter au panier"}
      </button>
    </div>
  );
}

export function FlashCountdown({ endsAt }: { endsAt: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (now === null) return <div className="h-12" />;
  const diff = Math.max(0, new Date(endsAt).getTime() - now);
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex items-center gap-2 font-mono text-lg" aria-label="Temps restant">
      {[pad(h), pad(m), pad(s)].map((v, i) => (
        <span key={i} className="rounded-lg bg-ink px-3 py-2 text-white">
          {v}
        </span>
      ))}
    </div>
  );
}

export type ReviewItem = {
  id: number;
  authorName: string;
  city: string | null;
  rating: number;
  title: string | null;
  comment: string;
  createdAt: Date;
};

export function ReviewsBlock({ reviews, productId, defaultName = "" }: { reviews: ReviewItem[]; productId: number | null; defaultName?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [rating, setRating] = useState(5);
  const [authorName, setAuthorName] = useState(defaultName);
  const [city, setCity] = useState("");
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const average = averageRating(reviews);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);
    startTransition(async () => {
      const res = await submitReviewAction({ productId, authorName, city, rating, title, comment });
      if (!res.ok) {
        setMessage({ tone: "error", text: res.error ?? "Une erreur est survenue." });
        return;
      }
      setMessage({ tone: "success", text: "Merci ! Votre avis a bien été publié." });
      setTitle("");
      setComment("");
      router.refresh();
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div>
        {reviews.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Stars value={average} className="h-5 w-5" />
            <span className="text-sm text-stone-600">
              {average.toFixed(1)} / 5 · {reviews.length} avis
            </span>
          </div>
        )}
        <ul className="space-y-4">
          {reviews.length === 0 && <li className="card p-5 text-sm text-stone-500">Aucun avis pour le moment. Soyez la première à partager le vôtre !</li>}
          {reviews.map((r) => (
            <li key={r.id} className="card p-5">
              <div className="flex items-center justify-between gap-3">
                <Stars value={r.rating} />
                <span className="text-xs text-stone-400">{formatShortDate(r.createdAt)}</span>
              </div>
              {r.title && <p className="mt-2 font-semibold text-ink">{r.title}</p>}
              <p className="mt-1 text-sm leading-relaxed text-stone-700">« {r.comment} »</p>
              <p className="mt-3 text-xs font-medium text-stone-500">
                {r.authorName}
                {r.city ? ` · ${r.city}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={submit} className="card h-fit space-y-4 p-5">
        <h3 className="font-display text-xl text-ink">Partagez votre expérience</h3>
        <div>
          <label className="label" htmlFor="rv-rating">
            Votre note
          </label>
          <select id="rv-rating" className="field" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} étoile{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="rv-name">
              Prénom / pseudo
            </label>
            <input id="rv-name" required className="field" value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="rv-city">
              Ville
            </label>
            <input id="rv-city" className="field" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="rv-title">
            Titre (facultatif)
          </label>
          <input id="rv-title" className="field" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="rv-comment">
            Votre avis
          </label>
          <textarea id="rv-comment" required minLength={10} maxLength={800} rows={4} className="field" value={comment} onChange={(e) => setComment(e.target.value)} />
        </div>
        {message && <p className={`text-sm ${message.tone === "error" ? "text-red-700" : "text-emerald-700"}`}>{message.text}</p>}
        <button type="submit" disabled={pending} className="btn-primary w-full">
          {pending ? "Envoi…" : "Publier mon avis"}
        </button>
      </form>
    </div>
  );
}

export type RecentItem = { slug: string; name: string; price: number; imageUrl: string };
const RECENT_KEY = "bs_recently_viewed";

// Mémoire locale : mémorise les produits consultés récemment sur l’appareil.
export function RecordView({ item }: { item: RecentItem }) {
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as RecentItem[];
      const next = [item, ...list.filter((i) => i.slug !== item.slug)].slice(0, 8);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // stockage indisponible : on ignore
    }
  }, [item.slug, item.name, item.price, item.imageUrl]);
  return null;
}

export function RecentlyViewed({ excludeSlug }: { excludeSlug?: string }) {
  const [items, setItems] = useState<RecentItem[]>([]);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as RecentItem[];
      setItems(list.filter((i) => i.slug !== excludeSlug).slice(0, 4));
    } catch {
      setItems([]);
    }
  }, [excludeSlug]);
  if (items.length === 0) return null;
  return (
    <section className="mt-16">
      <h2 className="mb-6 font-display text-2xl text-ink">Vus récemment</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((i) => (
          <Link key={i.slug} href={`/produit/${i.slug}`} className="group">
            <img src={i.imageUrl} alt={i.name} className="aspect-[3/4] w-full rounded-2xl object-cover" />
            <p className="mt-2 text-sm font-medium text-ink group-hover:text-brand">{i.name}</p>
            <p className="text-xs text-stone-500">{formatFCFA(i.price)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
