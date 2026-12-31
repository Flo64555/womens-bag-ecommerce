import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import type { ReactNode } from "react";
import { logoutAction } from "@/actions/user";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const LINKS = [
  { href: "/compte", label: "Tableau de bord" },
  { href: "/compte/profil", label: "Profil & données" },
  { href: "/compte/commandes", label: "Mes commandes" },
  { href: "/compte/adresses", label: "Carnet d’adresses" },
  { href: "/compte/paiements", label: "Moyens de paiement" },
  { href: "/compte/favoris", label: "Liste d’envies" },
];

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte");

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
      <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-4 shadow-sm lg:sticky lg:top-32">
        <div className="mb-4 border-b border-stone-100 px-2 pb-4">
          <p className="text-xs text-stone-500">Connectée en tant que</p>
          <p className="font-display text-lg text-ink">{user.fullName}</p>
          <p className="truncate text-xs text-stone-500">{user.email}</p>
        </div>
        <nav className="flex flex-col gap-1">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-xl px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="mt-3 border-t border-stone-100 pt-3">
          <button type="submit" className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50">
            <LogOut className="h-4 w-4" /> Se déconnecter
          </button>
        </form>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
