import type { Metadata } from "next";
import Link from "next/link";
import { Ruler } from "lucide-react";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Guide des tailles",
  description: "Dimensions de chaque modèle Bella Sacs, conseils de mesure et usages recommandés pour bien choisir votre sac.",
};

const SIZES = [
  { model: "Pochette Bonapriso", size: "24 × 14 × 4 cm", usage: "Soirée, cérémonies, dîners" },
  { model: "Clutch Deido Or", size: "26 × 15 × 3 cm", usage: "Soirée, mariage, événements" },
  { model: "Sac Soirée Elig-Essono", size: "20 × 12 × 6 cm", usage: "Soirée, essentiels (téléphone, clés)" },
  { model: "Pochette Makepe Noire", size: "22 × 13 × 3 cm", usage: "Quotidien léger, documents" },
  { model: "Pochette Wax Foumban", size: "22 × 14 × 4 cm", usage: "Sorties, fêtes, essentiels" },
  { model: "Sac Bonabéri Bleu", size: "26 × 18 × 9 cm", usage: "Sorties, journées légères" },
  { model: "Sac Raphia Ebolowa", size: "24 × 18 × 8 cm", usage: "Week-end, été" },
  { model: "Sac Bastos", size: "28 × 20 × 10 cm", usage: "Bureau, bandoulière confortable" },
  { model: "Sac Ndokoti", size: "28 × 22 × 9 cm", usage: "Quotidien, transport" },
  { model: "Sac Bonanjo", size: "30 × 22 × 12 cm", usage: "Travail, rendez-vous" },
  { model: "Sac Akwa Prestige", size: "32 × 24 × 12 cm", usage: "Sac de représentation, affaires" },
  { model: "Panier Raphia Kribi", size: "25 × 25 × 12 cm", usage: "Été, marché, sorties" },
  { model: "Cabas Bepanda", size: "38 × 28 × 12 cm", usage: "Travail, courses, ordinateur" },
  { model: "Cabas Wax Bamenda", size: "36 × 28 × 12 cm", usage: "Quotidien coloré, courses" },
  { model: "Cabas Raphia Limbé", size: "42 × 34 × 14 cm", usage: "Plage, marché, grands formats" },
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHero eyebrow="Aide au choix" title="Guide des tailles" text="Nos sacs sont exprimés en longueur × hauteur × profondeur, anses et bandoulière non comprises." />

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <h2 className="font-display text-2xl text-ink">Dimensions de nos modèles</h2>
          <div className="card mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Modèle</th>
                  <th className="px-5 py-3 font-semibold">Dimensions (L × H × P)</th>
                  <th className="px-5 py-3 font-semibold">Usage conseillé</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {SIZES.map((s) => (
                  <tr key={s.model} className="hover:bg-stone-50">
                    <td className="px-5 py-3 font-medium text-ink">{s.model}</td>
                    <td className="px-5 py-3 text-stone-700">{s.size}</td>
                    <td className="px-5 py-3 text-stone-600">{s.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <Ruler className="h-7 w-7 text-brand" />
            <h2 className="mt-4 font-display text-xl text-ink">Comment mesurer un sac</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
              <li>Posez le sac à plat, sans le remplir.</li>
              <li>Mesurez la longueur en bas, d’un bord à l’autre.</li>
              <li>Mesurez la hauteur du bas jusqu’à l’ouverture (sans l’anse).</li>
              <li>Mesurez la profondeur, côté à côté au niveau le plus large.</li>
            </ol>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl text-ink">Nos conseils</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
              <li>Pour un ordinateur portable 13 pouces, visez au moins 28 cm de longueur.</li>
              <li>Un sac de soirée doit contenir votre téléphone, vos clés et vos cartes.</li>
              <li>Les matières naturelles (raphia, paille) se déforment peu, mais évitez les charges trop lourdes.</li>
              <li>Le wax et le raphia peuvent présenter de légères variations de teinte : c’est leur signature.</li>
            </ul>
          </div>
        </section>

        <section className="card p-6 text-sm text-stone-700">
          Un doute sur la taille idéale ? Écrivez-nous avec vos habitudes (usage, quantité d’objets à transporter) : notre équipe vous conseille{" "}
          <Link href="/contact" className="font-semibold text-brand underline">
            depuis le formulaire de contact
          </Link>{" "}
          ou sur WhatsApp.
        </section>
      </div>
    </>
  );
}
