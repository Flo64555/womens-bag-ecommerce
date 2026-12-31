import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-8xl font-semibold text-brand">404</p>
      <h1 className="mt-4 font-display text-3xl text-ink">Oups ! Ce sac a disparu.</h1>
      <p className="mt-3 max-w-md text-stone-600">La page que vous cherchez n’existe pas ou a été déplacée. Retrouvez nos collections ou revenez à l’accueil.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Retour à l’accueil
        </Link>
        <Link href="/boutique" className="btn-outline">
          Voir la boutique <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/faq" className="btn-outline">
          Aide & FAQ
        </Link>
      </div>
    </section>
  );
}
