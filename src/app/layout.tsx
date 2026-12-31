import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { CookieBanner, Footer, Header } from "@/components/site";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: {
    default: "Bella Sacs | Sacs à main pour femmes au Cameroun",
    template: "%s | Bella Sacs",
  },
  description:
    "Sacs à main, bandoulières, pochettes et cabas pour femmes, livrés à Douala, Yaoundé et partout au Cameroun. Paiement MTN MoMo et Orange Money.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="fr">
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        <CartProvider>
          <Header userName={user?.fullName ?? null} />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
        </CartProvider>
      </body>
    </html>
  );
}
