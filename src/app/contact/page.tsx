import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/site";
import { PageHero } from "@/components/ui";
import { SITE } from "@/lib/shop-config";

export const metadata: Metadata = {
  title: "Contact & localisation",
  description: "Contactez Bella Sacs : boutiques à Akwa (Douala) et Bastos (Yaoundé), WhatsApp, téléphone et e-mail.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons-nous" text="Une question sur une commande, une taille ou un partenariat ? Notre équipe vous répond sous 24 h ouvrées." />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div className="space-y-5">
          {SITE.stores.map((s) => (
            <div key={s.label} className="card flex gap-4 p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="font-semibold text-ink">
                  {s.label} · {s.city}
                </p>
                <p className="text-sm text-stone-600">{s.address}</p>
              </div>
            </div>
          ))}
          <div className="card space-y-4 p-5 text-sm text-stone-700">
            <p className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-brand" /> {SITE.phone} ·{" "}
              <a href={SITE.whatsapp} className="font-semibold text-brand underline">
                WhatsApp
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-brand" /> {SITE.email}
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-brand" /> {SITE.hours}
            </p>
          </div>
          <iframe
            title="Localisation de la boutique Akwa à Douala"
            src="https://www.google.com/maps?q=Akwa%2C+Douala+Cameroun&output=embed"
            className="h-72 w-full rounded-2xl border border-stone-200"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div>
          <h2 className="mb-4 font-display text-2xl text-ink">Envoyez-nous un message</h2>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
