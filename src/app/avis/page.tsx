import type { Metadata } from "next";
import { ReviewsBlock } from "@/components/shop";
import { PageHero, Stars } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { listReviews } from "@/lib/data";
import { averageRating } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Avis clients & témoignages",
  description: "Ce que disent nos clientes de Douala, Yaoundé, Bamenda et d’ailleurs. Partagez aussi votre expérience.",
};

export default async function ReviewsPage() {
  const [testimonials, user] = await Promise.all([listReviews(), getCurrentUser()]);
  const avg = averageRating(testimonials);

  return (
    <>
      <PageHero eyebrow="Témoignages" title="Avis clients" text="Leurs mots valent mieux que nos promesses. Lisez les expériences de nos clientes, puis partagez la vôtre.">
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-stone-700">
          <Stars value={avg} className="h-6 w-6" />
          <span>
            {avg.toFixed(1)} / 5 · {testimonials.length} avis
          </span>
        </div>
      </PageHero>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ReviewsBlock reviews={testimonials} productId={null} defaultName={user?.fullName.split(" ")[0] ?? ""} />
      </div>
    </>
  );
}
