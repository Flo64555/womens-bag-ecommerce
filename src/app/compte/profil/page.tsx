import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/account";
import { getCurrentUser } from "@/lib/auth";
import { formatDate } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Profil & données personnelles" };

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte/profil");
  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Profil & données personnelles</h1>
      <p className="mt-2 text-sm text-stone-600">Membre depuis le {formatDate(user.createdAt)}.</p>
      <div className="mt-8">
        <ProfileForm user={{ fullName: user.fullName, email: user.email, phone: user.phone ?? "", city: user.city ?? "" }} />
      </div>
    </div>
  );
}
