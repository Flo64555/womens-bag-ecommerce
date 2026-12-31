import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CookiePreferences } from "@/components/site";
import { PageHero } from "@/components/ui";
import { LEGAL_DOCS } from "@/lib/content";

// Pages légales : cgv, mentions-legales, confidentialite, retours, livraison, cookies.
type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  return { title: doc ? doc.title : "Page introuvable" };
}

export default async function LegalPage({ params }: { params: Params }) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) notFound();

  return (
    <>
      <PageHero eyebrow="Informations légales" title={doc.title} text={`Dernière mise à jour : ${doc.updated}`} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-base leading-relaxed text-stone-700">{doc.intro}</p>
        <div className="mt-10 space-y-8">
          {doc.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl text-ink">{s.title}</h2>
              {s.body.map((paragraph, i) => (
                <p key={i} className="mt-3 leading-relaxed text-stone-700">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        {slug === "cookies" && <CookiePreferences />}
      </article>
    </>
  );
}
