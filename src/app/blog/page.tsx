import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { BLOG_POSTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog & actualités",
  description: "Conseils de style, savoir-faire artisanal et entretien de vos sacs : le blog Bella Sacs.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog & actualités" title="Le journal de Bella Sacs" text="Conseils de style, savoir-faire artisanal, entretien de vos sacs et nouvelles de nos collections." />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
        {BLOG_POSTS.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card group flex flex-col overflow-hidden transition hover:shadow-md">
            <img src={post.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs uppercase tracking-wider text-stone-500">
                {post.dateLabel} · {post.readTime} de lecture
              </p>
              <h2 className="mt-2 font-display text-2xl leading-snug text-ink group-hover:text-brand">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{post.excerpt}</p>
              <span className="mt-5 text-sm font-semibold text-brand">Lire l’article →</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
