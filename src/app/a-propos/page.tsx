import type { Metadata } from "next";
import Link from "next/link";
import { Gem, HandHeart, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos : notre histoire",
  description: "Bella Sacs, marque camerounaise de sacs pour femmes : artisanat local, élégance accessible et engagement envers nos clientes.",
};

const VALUES = [
  { icon: HandHeart, title: "Un artisanat qui a du sens", text: "Raphia tressé à la main, wax confectionné par nos couturières : chaque sac soutient des savoir-faire locaux." },
  { icon: Gem, title: "Élégance accessible", text: "Des matières choisies avec soin et des prix justes, affichés en FCFA, sans frais cachés." },
  { icon: ShieldCheck, title: "Confiance et transparence", text: "Paiement Mobile Money, retours sous 7 jours et données protégées conformément au RGPD et à la loi camerounaise." },
];

const STATS = [
  { value: "18", label: "modèles dans nos collections" },
  { value: "14", label: "villes desservies au Cameroun" },
  { value: "2", label: "boutiques : Akwa et Bastos" },
  { value: "7 j", label: "pour changer d’avis" },
];

const TIMELINE = [
  { year: "2021", text: "Premier atelier de wax à Bamenda avec des couturières partenaires." },
  { year: "2023", text: "Ouverture de la boutique Akwa, à Douala." },
  { year: "2025", text: "Boutique Bastos à Yaoundé et premières collections raphia." },
  { year: "2026", text: "Lancement de la boutique en ligne pour livrer partout au Cameroun." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre histoire"
        title="Un sac, une histoire, une femme."
        text="Bella Sacs est une marque camerounaise de sacs pour femmes, née à Douala de l’envie de faire rimer élégance, solidité et accessibilité."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <img
          src="https://images.pexels.com/photos/8396312/pexels-photo-8396312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800"
          alt="Clientes qui choisissent des sacs en boutique"
          loading="lazy"
          className="aspect-[4/5] w-full rounded-3xl object-cover"
        />
        <div className="space-y-5 leading-relaxed text-stone-700">
          <p className="eyebrow">Le point de départ</p>
          <h2 className="font-display text-3xl text-ink">Pourquoi trouver un beau sac est si difficile ?</h2>
          <p>
            Tout a commencé par une question simple : pourquoi est-il si difficile, au Cameroun, de trouver un sac à la fois élégant, solide et abordable ? Entre les modèles importés peu adaptés à notre climat et les produits de qualité inégale, il manquait une marque pensée pour nous.
          </p>
          <p>
            Nous avons alors réuni des cuirs choisis avec soin, du raphia tressé à la main et des tissus wax confectionnés par des couturières de Bamenda. Chaque collection porte le nom d’un quartier ou d’une ville du pays, comme une carte d’identité.
          </p>
          <p>
            Aujourd’hui, Bella Sacs livre ses modèles dans 14 villes et accueille ses clientes dans deux boutiques, à Akwa (Douala) et à Bastos (Yaoundé). Notre promesse reste la même : un sac qui vous ressemble.
          </p>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          {VALUES.map((v) => (
            <div key={v.title} className="card p-7">
              <v.icon className="h-7 w-7 text-brand" />
              <h3 className="mt-4 font-display text-xl text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-5xl font-semibold text-brand">{s.value}</p>
              <p className="mt-2 text-sm text-stone-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <p className="eyebrow">Nos étapes clés</p>
        <h2 className="mt-2 font-display text-3xl text-ink">Notre parcours</h2>
        <ol className="mt-8 space-y-6 border-l-2 border-brand-soft pl-6">
          {TIMELINE.map((t) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-cream bg-brand" />
              <p className="font-display text-lg font-semibold text-brand">{t.year}</p>
              <p className="text-stone-700">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-brand px-4 py-16 text-center text-white">
        <h2 className="font-display text-3xl">Trouvez le sac qui vous ressemble</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">Découvrez nos collections et laissez-vous guider par nos conseils.</p>
        <Link href="/boutique" className="mt-7 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-gold">
          Découvrir la boutique
        </Link>
      </section>
    </>
  );
}
