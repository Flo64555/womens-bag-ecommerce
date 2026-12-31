import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/content";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Article introuvable" };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/blog" className="text-sm font-medium text-brand hover:underline">
        ← Retour au blog
      </Link>
      <p className="mt-6 text-xs uppercase tracking-wider text-stone-500">
        {post.dateLabel} · {post.readTime} de lecture
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight text-ink">{post.title}</h1>
      <img src={post.image} alt="" className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover" />
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone-700">
        {post.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="card mt-12 p-6 text-center">
        <p className="font-display text-xl text-ink">Envie de passer à l’action ?</p>
        <Link href="/boutique" className="btn-primary mt-4">
          Découvrir la boutique
        </Link>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-ink">À lire aussi</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/blog/${o.slug}`} className="card p-5 hover:border-brand">
              <p className="font-display text-lg leading-snug text-ink">{o.title}</p>
              <p className="mt-2 text-xs text-stone-500">{o.readTime} de lecture</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
