"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { sendContactAction, subscribeNewsletterAction } from "@/actions/shop";
import { useCart } from "@/components/cart";
import { CATEGORIES, SITE } from "@/lib/shop-config";

const NAV = [
  { href: "/boutique", label: "Boutique" },
  { href: "/boutique#collections", label: "Collections" },
  { href: "/promotions", label: "Promotions" },
  { href: "/guide-des-tailles", label: "Guide des tailles" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Header({ userName }: { userName: string | null }) {
  const { count, setOpen: setCartOpen } = useCart();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-cream/95 backdrop-blur">
      <div className="bg-ink px-4 py-2 text-center text-xs text-white/90">
        Livraison offerte dès 50 000 FCFA · Douala et Yaoundé · Paiement MTN MoMo et Orange Money
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:gap-6 lg:px-8">
        <button type="button" onClick={() => setMenu(true)} className="rounded-full p-2 hover:bg-stone-100 lg:hidden" aria-label="Ouvrir le menu">
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/" className="font-display text-2xl font-bold tracking-tight text-ink">
          BELLA<span className="text-brand"> SACS</span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-stone-700 hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/boutique?q=${encodeURIComponent(q.trim())}#resultats`);
          }}
          className="ml-auto hidden items-center gap-2 rounded-full border border-stone-300 bg-white px-4 md:flex"
        >
          <Search className="h-4 w-4 text-stone-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un sac…" aria-label="Rechercher un sac" className="w-40 bg-transparent py-2 text-sm outline-none lg:w-48" />
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Link href="/compte/favoris" aria-label="Liste d’envies" className="rounded-full p-2 hover:bg-stone-100">
            <Heart className="h-5 w-5" />
          </Link>
          <Link href={userName ? "/compte" : "/connexion"} aria-label="Mon compte" className="flex items-center gap-1.5 rounded-full p-2 hover:bg-stone-100">
            <User className="h-5 w-5" />
            {userName && <span className="hidden text-sm font-medium xl:inline">{userName.split(" ")[0]}</span>}
          </Link>
          <button type="button" onClick={() => setCartOpen(true)} aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`} className="relative rounded-full p-2 hover:bg-stone-100">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">{count}</span>
            )}
          </button>
        </div>
      </div>
      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenu(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col gap-1 overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-xl">Menu</span>
              <button type="button" onClick={() => setMenu(false)} aria-label="Fermer le menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenu(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-stone-100">
                {item.label}
              </Link>
            ))}
            <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wider text-stone-400">Catégories</p>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/boutique?category=${c.slug}#resultats`} onClick={() => setMenu(false)} className="rounded-xl px-3 py-2.5 text-sm hover:bg-stone-100">
                {c.label}
              </Link>
            ))}
            <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wider text-stone-400">Mon espace</p>
            <Link href="/compte" onClick={() => setMenu(false)} className="rounded-xl px-3 py-2.5 text-sm hover:bg-stone-100">
              Mon compte
            </Link>
            <Link href="/compte/commandes" onClick={() => setMenu(false)} className="rounded-xl px-3 py-2.5 text-sm hover:bg-stone-100">
              Mes commandes
            </Link>
          </aside>
        </div>
      )}
    </header>
  );
}

export function NewsletterForm() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    startTransition(async () => {
      const res = await subscribeNewsletterAction(email);
      setMessage(res.message);
      if (res.ok) form.reset();
    });
  };
  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input name="email" type="email" required placeholder="Votre e-mail" aria-label="Votre e-mail" className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold" />
        <button type="submit" disabled={pending} className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink hover:bg-white disabled:opacity-60">
          OK
        </button>
      </div>
      {message && <p className="text-xs text-gold">{message}</p>}
    </form>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-2xl font-bold text-white">
            BELLA<span className="text-gold"> SACS</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed">Sacs à main, bandoulières, pochettes et cabas pour femmes, conçus au Cameroun. Le sac qui vous ressemble.</p>
          <p className="mt-4 text-sm">
            {SITE.phone}
            <br />
            {SITE.email}
          </p>
          <div className="mt-5">
            <p className="mb-2 text-sm font-medium text-white">Newsletter</p>
            <NewsletterForm />
          </div>
        </div>
        <FooterCol
          title="Boutique"
          links={[
            ...CATEGORIES.map((c) => ({ href: `/boutique?category=${c.slug}#resultats`, label: c.label })),
            { href: "/promotions", label: "Promotions & ventes flash" },
            { href: "/boutique#collections", label: "Collections" },
          ]}
        />
        <FooterCol
          title="Aide & contact"
          links={[
            { href: "/faq", label: "Foire aux questions" },
            { href: "/guide-des-tailles", label: "Guide des tailles" },
            { href: "/avis", label: "Avis clients" },
            { href: "/blog", label: "Blog & actualités" },
            { href: "/contact", label: "Contact & localisation" },
          ]}
        />
        <FooterCol
          title="Informations légales"
          links={[
            { href: "/cgv", label: "Conditions générales de vente" },
            { href: "/mentions-legales", label: "Mentions légales" },
            { href: "/confidentialite", label: "Politique de confidentialité" },
            { href: "/retours", label: "Retours & remboursements" },
            { href: "/livraison", label: "Livraison & expédition" },
            { href: "/cookies", label: "Gestion des cookies" },
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Bella Sacs · Tous droits réservés</p>
          <p>Paiements : MTN MoMo · Orange Money · Visa · Mastercard</p>
        </div>
      </div>
    </footer>
  );
}

// ---- Consentement cookies (cookie « bs_cookie_consent », valable 6 mois) ----
const CONSENT_COOKIE = "bs_cookie_consent";
type Consent = { necessary: true; analytics: boolean; marketing: boolean; savedAt: string };

function readConsent(): Consent | null {
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match.split("=").slice(1).join("="))) as Consent;
  } catch {
    return null;
  }
}

function writeConsent(analytics: boolean, marketing: boolean) {
  const value: Consent = { necessary: true, analytics, marketing, savedAt: new Date().toISOString() };
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; path=/; max-age=15552000; samesite=lax`;
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readConsent() === null);
  }, []);

  if (!visible) return null;

  const choose = (analytics: boolean, marketing: boolean) => {
    writeConsent(analytics, marketing);
    setVisible(false);
  };

  return (
    <div role="dialog" aria-label="Gestion des cookies" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl sm:flex sm:items-center sm:gap-6">
      <p className="text-sm leading-relaxed text-stone-700">
        Nous utilisons des cookies essentiels au fonctionnement du site (panier, connexion). Avec votre accord, nous utilisons aussi des cookies de mesure d’audience et de personnalisation.{" "}
        <Link href="/cookies" className="font-semibold text-brand underline">
          En savoir plus
        </Link>
      </p>
      <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
        <button type="button" onClick={() => choose(false, false)} className="btn-outline">
          Refuser
        </button>
        <button type="button" onClick={() => choose(true, true)} className="btn-primary">
          Tout accepter
        </button>
      </div>
    </div>
  );
}

function ConsentRow({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <label className="flex items-start justify-between gap-4 rounded-xl border border-stone-200 p-4">
      <span>
        <span className="block font-medium text-ink">{title}</span>
        <span className="text-sm text-stone-600">{text}</span>
      </span>
      <input type="checkbox" className="mt-1 h-5 w-5 accent-[#8b3a1e]" checked={checked} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} />
    </label>
  );
}

export function CookiePreferences() {
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (c) {
      setAnalytics(c.analytics);
      setMarketing(c.marketing);
    }
  }, []);

  return (
    <div className="card mt-10 p-6">
      <h2 className="font-display text-2xl text-ink">Gérer mes préférences</h2>
      <div className="mt-5 space-y-3">
        <ConsentRow title="Cookies essentiels" text="Panier, connexion, sécurité. Toujours actifs." checked disabled />
        <ConsentRow title="Mesure d’audience" text="Statistiques anonymes pour améliorer le site." checked={analytics} onChange={setAnalytics} />
        <ConsentRow title="Personnalisation & publicité" text="Offres et contenus adaptés à vos centres d’intérêt." checked={marketing} onChange={setMarketing} />
      </div>
      <button
        type="button"
        onClick={() => {
          writeConsent(analytics, marketing);
          setSaved(true);
        }}
        className="btn-primary mt-6"
      >
        Enregistrer mes choix
      </button>
      {saved && <p className="mt-3 text-sm text-emerald-700">Vos préférences ont été enregistrées.</p>}
    </div>
  );
}

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    setMessage(null);
    startTransition(async () => {
      const res = await sendContactAction(payload);
      if (!res.ok) {
        setMessage({ tone: "error", text: res.error ?? "Une erreur est survenue." });
        return;
      }
      setMessage({ tone: "success", text: "Merci ! Notre équipe vous répondra sous 24 h ouvrées." });
      form.reset();
    });
  };

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="c-name">Nom complet</label>
          <input id="c-name" name="name" required className="field" />
        </div>
        <div>
          <label className="label" htmlFor="c-email">E-mail</label>
          <input id="c-email" name="email" type="email" required className="field" />
        </div>
        <div>
          <label className="label" htmlFor="c-phone">Téléphone (facultatif)</label>
          <input id="c-phone" name="phone" inputMode="tel" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="c-subject">Sujet</label>
          <select id="c-subject" name="subject" className="field" defaultValue="Commande en cours">
            <option>Commande en cours</option>
            <option>Question sur un produit</option>
            <option>Taille et conseils</option>
            <option>Retour ou échange</option>
            <option>Partenariat</option>
            <option>Autre demande</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="c-message">Message</label>
        <textarea id="c-message" name="message" required minLength={10} rows={5} className="field" />
      </div>
      {message && <p className={`text-sm ${message.tone === "error" ? "text-red-700" : "text-emerald-700"}`}>{message.text}</p>}
      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Envoi…" : "Envoyer le message"}
      </button>
    </form>
  );
}
