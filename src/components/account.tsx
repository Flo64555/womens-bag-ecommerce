"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import {
  changePasswordAction,
  deleteAccountAction,
  deleteAddressAction,
  deletePaymentMethodAction,
  loginAction,
  registerAction,
  saveAddressAction,
  savePaymentMethodAction,
  setDefaultPaymentMethodAction,
  updateProfileAction,
} from "@/actions/user";
import { useCart } from "@/components/cart";
import { Notice } from "@/components/ui";
import { CITIES } from "@/lib/shop-config";

type Msg = { tone: "success" | "error"; text: string } | null;

export function AuthForms({ next }: { next: string }) {
  const router = useRouter();
  const { refresh } = useCart();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");
    setError(null);
    startTransition(async () => {
      const res =
        mode === "login"
          ? await loginAction({ email, password })
          : await registerAction({
              fullName: String(fd.get("fullName") ?? ""),
              email,
              password,
              phone: String(fd.get("phone") ?? ""),
              city: String(fd.get("city") ?? ""),
            });
      if (!res.ok) {
        setError(res.error ?? "Une erreur est survenue.");
        return;
      }
      await refresh();
      router.push(next);
      router.refresh();
    });
  };

  return (
    <div className="card p-6 sm:p-8">
      <div className="mb-6 grid grid-cols-2 rounded-full bg-stone-100 p-1 text-sm font-semibold">
        <button type="button" onClick={() => setMode("login")} className={`rounded-full py-2 ${mode === "login" ? "bg-white shadow text-ink" : "text-stone-500"}`}>
          Se connecter
        </button>
        <button type="button" onClick={() => setMode("register")} className={`rounded-full py-2 ${mode === "register" ? "bg-white shadow text-ink" : "text-stone-500"}`}>
          Créer un compte
        </button>
      </div>
      <form onSubmit={onSubmit} className="space-y-4" key={mode}>
        {mode === "register" && (
          <>
            <div>
              <label className="label" htmlFor="fullName">Nom complet</label>
              <input id="fullName" name="fullName" required className="field" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="phone">Téléphone</label>
                <input id="phone" name="phone" inputMode="tel" placeholder="6XX XXX XXX" className="field" />
              </div>
              <div>
                <label className="label" htmlFor="city">Ville</label>
                <select id="city" name="city" className="field" defaultValue="Douala">
                  {CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" />
        </div>
        <div>
          <label className="label" htmlFor="password">Mot de passe</label>
          <input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={mode === "register" ? 8 : undefined} required className="field" />
          {mode === "register" && <p className="mt-1 text-xs text-stone-500">Au moins 8 caractères.</p>}
        </div>
        {error && <Notice tone="error">{error}</Notice>}
        <button type="submit" disabled={pending} className="btn-primary w-full">
          {pending ? "Patientez…" : mode === "login" ? "Se connecter" : "Créer mon compte"}
        </button>
        <p className="text-center text-xs text-stone-500">Votre panier et vos favoris sont conservés automatiquement dans votre compte.</p>
      </form>
    </div>
  );
}

export function ProfileForm({ user }: { user: { fullName: string; email: string; phone: string; city: string } }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [info, setInfo] = useState<Msg>(null);
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [city, setCity] = useState(user.city || "Douala");
  const [pwd, setPwd] = useState({ current: "", next: "" });
  const [pwdMsg, setPwdMsg] = useState<Msg>(null);
  const [deletePwd, setDeletePwd] = useState("");
  const [delMsg, setDelMsg] = useState<Msg>(null);

  const saveInfo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInfo(null);
    startTransition(async () => {
      const res = await updateProfileAction({ fullName, phone, city });
      setInfo(res.ok ? { tone: "success", text: "Vos informations ont été mises à jour." } : { tone: "error", text: res.error ?? "Erreur." });
      if (res.ok) router.refresh();
    });
  };

  const savePassword = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPwdMsg(null);
    startTransition(async () => {
      const res = await changePasswordAction(pwd);
      setPwdMsg(res.ok ? { tone: "success", text: "Mot de passe modifié." } : { tone: "error", text: res.error ?? "Erreur." });
      if (res.ok) setPwd({ current: "", next: "" });
    });
  };

  const deleteAccount = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!window.confirm("Supprimer définitivement votre compte ? Cette action est irréversible.")) return;
    setDelMsg(null);
    startTransition(async () => {
      const res = await deleteAccountAction(deletePwd);
      if (res && !res.ok) setDelMsg({ tone: "error", text: res.error ?? "Erreur." });
    });
  };

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h2 className="font-display text-xl text-ink">Informations personnelles</h2>
        <form onSubmit={saveInfo} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="p-name">Nom complet</label>
            <input id="p-name" required className="field" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="p-email">E-mail (non modifiable)</label>
            <input id="p-email" className="field bg-stone-100" value={user.email} disabled readOnly />
          </div>
          <div>
            <label className="label" htmlFor="p-phone">Téléphone</label>
            <input id="p-phone" inputMode="tel" placeholder="6XX XXX XXX" className="field" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="p-city">Ville</label>
            <select id="p-city" className="field" value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={pending} className="btn-primary">
              Enregistrer
            </button>
            {info && <span className={`text-sm ${info.tone === "error" ? "text-red-700" : "text-emerald-700"}`}>{info.text}</span>}
          </div>
        </form>
      </section>

      <section className="card p-6">
        <h2 className="font-display text-xl text-ink">Mot de passe</h2>
        <form onSubmit={savePassword} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="pw-current">Mot de passe actuel</label>
            <input id="pw-current" type="password" required className="field" value={pwd.current} onChange={(e) => setPwd({ ...pwd, current: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="pw-next">Nouveau mot de passe</label>
            <input id="pw-next" type="password" required minLength={8} className="field" value={pwd.next} onChange={(e) => setPwd({ ...pwd, next: e.target.value })} />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={pending} className="btn-outline">
              Modifier le mot de passe
            </button>
            {pwdMsg && <span className={`text-sm ${pwdMsg.tone === "error" ? "text-red-700" : "text-emerald-700"}`}>{pwdMsg.text}</span>}
          </div>
        </form>
      </section>

      <section className="card p-6">
        <h2 className="font-display text-xl text-ink">Mes données personnelles (RGPD)</h2>
        <p className="mt-2 text-sm text-stone-600">
          Vous pouvez télécharger une copie de toutes vos données (profil, adresses, commandes, favoris, avis) au format JSON, ou supprimer votre compte.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="/api/compte/export" className="btn-outline">
            Télécharger mes données
          </a>
        </div>
        <details className="mt-6 rounded-xl border border-red-200 bg-red-50/40 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-red-700">Supprimer mon compte</summary>
          <form onSubmit={deleteAccount} className="mt-4 flex flex-wrap items-end gap-3">
            <div className="min-w-60 flex-1">
              <label className="label" htmlFor="del-pwd">Confirmez avec votre mot de passe</label>
              <input id="del-pwd" type="password" required className="field" value={deletePwd} onChange={(e) => setDeletePwd(e.target.value)} />
            </div>
            <button type="submit" disabled={pending} className="rounded-full bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800">
              Supprimer définitivement
            </button>
          </form>
          {delMsg && <p className="mt-3 text-sm text-red-700">{delMsg.text}</p>}
        </details>
      </section>
    </div>
  );
}

export type AddressRow = {
  id: number;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  quartier: string;
  addressLine: string;
  isDefault: boolean;
};

const EMPTY_ADDRESS = { label: "Domicile", fullName: "", phone: "", city: "Douala", quartier: "", addressLine: "" };

export function AddressManager({ addresses }: { addresses: AddressRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_ADDRESS);
  const [isDefault, setIsDefault] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  const set = (key: keyof typeof EMPTY_ADDRESS, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const reset = () => {
    setEditingId(null);
    setForm(EMPTY_ADDRESS);
    setIsDefault(false);
  };
  const edit = (a: AddressRow) => {
    setEditingId(a.id);
    setForm({ label: a.label, fullName: a.fullName, phone: a.phone, city: a.city, quartier: a.quartier, addressLine: a.addressLine });
    setIsDefault(a.isDefault);
    setMsg(null);
  };

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg(null);
    startTransition(async () => {
      const res = await saveAddressAction({ id: editingId ?? undefined, ...form, isDefault });
      if (!res.ok) {
        setMsg({ tone: "error", text: res.error ?? "Erreur." });
        return;
      }
      setMsg({ tone: "success", text: editingId ? "Adresse mise à jour." : "Adresse ajoutée." });
      reset();
      router.refresh();
    });
  };

  const remove = (id: number) => {
    if (!window.confirm("Supprimer cette adresse ?")) return;
    startTransition(async () => {
      await deleteAddressAction(id);
      if (editingId === id) reset();
      router.refresh();
    });
  };

  const makeDefault = (a: AddressRow) => {
    startTransition(async () => {
      await saveAddressAction({ id: a.id, label: a.label, fullName: a.fullName, phone: a.phone, city: a.city, quartier: a.quartier, addressLine: a.addressLine, isDefault: true });
      router.refresh();
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <ul className="space-y-4">
        {addresses.length === 0 && <li className="card p-6 text-sm text-stone-500">Vous n’avez encore aucune adresse enregistrée.</li>}
        {addresses.map((a) => (
          <li key={a.id} className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-ink">
                {a.label} {a.isDefault && <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand-dark">Par défaut</span>}
              </p>
              <div className="flex gap-3 text-xs font-semibold">
                <button type="button" onClick={() => edit(a)} className="text-brand hover:underline">
                  Modifier
                </button>
                {!a.isDefault && (
                  <button type="button" onClick={() => makeDefault(a)} className="text-stone-600 hover:underline">
                    Définir par défaut
                  </button>
                )}
                <button type="button" onClick={() => remove(a.id)} className="text-red-600 hover:underline">
                  Supprimer
                </button>
              </div>
            </div>
            <p className="mt-2 text-sm text-stone-700">{a.fullName} · {a.phone}</p>
            <p className="text-sm text-stone-600">
              {a.addressLine}, {a.quartier}, {a.city}
            </p>
          </li>
        ))}
      </ul>

      <form onSubmit={save} className="card h-fit space-y-4 p-6">
        <h2 className="font-display text-xl text-ink">{editingId ? "Modifier l’adresse" : "Ajouter une adresse"}</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <div>
            <label className="label" htmlFor="a-label">Libellé</label>
            <input id="a-label" required className="field" value={form.label} onChange={(e) => set("label", e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="a-name">Destinataire</label>
            <input id="a-name" required className="field" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="a-phone">Téléphone</label>
            <input id="a-phone" required placeholder="6XX XXX XXX" className="field" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="a-city">Ville</label>
            <select id="a-city" className="field" value={form.city} onChange={(e) => set("city", e.target.value)}>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="a-quartier">Quartier</label>
            <input id="a-quartier" required className="field" value={form.quartier} onChange={(e) => set("quartier", e.target.value)} />
          </div>
          <div className="sm:col-span-2 xl:col-span-1">
            <label className="label" htmlFor="a-line">Adresse précise et repères</label>
            <input id="a-line" required className="field" value={form.addressLine} onChange={(e) => set("addressLine", e.target.value)} />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" checked={isDefault} onChange={(e) => setIsDefault(e.target.checked)} className="accent-[#8b3a1e]" />
          Utiliser comme adresse par défaut
        </label>
        {msg && <Notice tone={msg.tone === "error" ? "error" : "success"}>{msg.text}</Notice>}
        <div className="flex gap-3">
          <button type="submit" disabled={pending} className="btn-primary flex-1">
            {editingId ? "Mettre à jour" : "Ajouter"}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="btn-outline">
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export type MethodRow = {
  id: number;
  type: string;
  label: string;
  phone: string | null;
  cardBrand: string | null;
  cardLast4: string | null;
  cardExpiry: string | null;
  holderName: string | null;
  isDefault: boolean;
};

export function PaymentManager({ methods }: { methods: MethodRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [type, setType] = useState<"mtn_momo" | "orange_money" | "card">("mtn_momo");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [holderName, setHolderName] = useState("");
  const [msg, setMsg] = useState<Msg>(null);

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg(null);
    startTransition(async () => {
      const res = await savePaymentMethodAction({ type, phone, cardNumber, cardExpiry, holderName });
      if (!res.ok) {
        setMsg({ tone: "error", text: res.error ?? "Erreur." });
        return;
      }
      setMsg({ tone: "success", text: "Moyen de paiement enregistré." });
      setPhone("");
      setCardNumber("");
      setCardExpiry("");
      setHolderName("");
      router.refresh();
    });
  };

  const act = (fn: () => Promise<unknown>) => {
    startTransition(async () => {
      await fn();
      router.refresh();
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <ul className="space-y-4">
        {methods.length === 0 && <li className="card p-6 text-sm text-stone-500">Aucun moyen de paiement enregistré.</li>}
        {methods.map((m) => (
          <li key={m.id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="font-semibold text-ink">
                {m.label} {m.isDefault && <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand-dark">Par défaut</span>}
              </p>
              <p className="text-xs text-stone-500">
                {m.type === "card" ? `Carte ${m.cardBrand ?? ""} · expire ${m.cardExpiry ?? ""}${m.holderName ? ` · ${m.holderName}` : ""}` : "Mobile Money"}
              </p>
            </div>
            <div className="flex gap-3 text-xs font-semibold">
              {!m.isDefault && (
                <button type="button" disabled={pending} onClick={() => act(() => setDefaultPaymentMethodAction(m.id))} className="text-stone-600 hover:underline">
                  Définir par défaut
                </button>
              )}
              <button
                type="button"
                disabled={pending}
                onClick={() => {
                  if (window.confirm("Retirer ce moyen de paiement ?")) act(() => deletePaymentMethodAction(m.id));
                }}
                className="text-red-600 hover:underline"
              >
                Retirer
              </button>
            </div>
          </li>
        ))}
        <li className="px-1 text-xs text-stone-500">Pour votre sécurité, nous ne conservons jamais le numéro complet de votre carte : seuls la marque, les 4 derniers chiffres et l’expiration sont enregistrés.</li>
      </ul>

      <form onSubmit={add} className="card h-fit space-y-4 p-6">
        <h2 className="font-display text-xl text-ink">Ajouter un moyen de paiement</h2>
        <div className="grid grid-cols-3 gap-2 text-sm">
          {(
            [
              ["mtn_momo", "MTN MoMo"],
              ["orange_money", "Orange Money"],
              ["card", "Carte"],
            ] as const
          ).map(([value, label]) => (
            <button key={value} type="button" onClick={() => setType(value)} className={`rounded-xl border px-3 py-2 font-medium ${type === value ? "border-brand bg-brand-soft text-brand-dark" : "border-stone-200"}`}>
              {label}
            </button>
          ))}
        </div>
        {type === "card" ? (
          <>
            <div>
              <label className="label" htmlFor="card-number">Numéro de carte</label>
              <input id="card-number" inputMode="numeric" autoComplete="cc-number" placeholder="•••• •••• •••• ••••" className="field" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="card-exp">Expiration (MM/AA)</label>
                <input id="card-exp" placeholder="08/29" className="field" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="card-holder">Titulaire</label>
                <input id="card-holder" className="field" value={holderName} onChange={(e) => setHolderName(e.target.value)} />
              </div>
            </div>
          </>
        ) : (
          <div>
            <label className="label" htmlFor="mm-phone">Numéro Mobile Money</label>
            <input id="mm-phone" inputMode="tel" placeholder="6XX XXX XXX" className="field" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        )}
        {msg && <Notice tone={msg.tone === "error" ? "error" : "success"}>{msg.text}</Notice>}
        <button type="submit" disabled={pending} className="btn-primary w-full">
          Enregistrer
        </button>
      </form>
    </div>
  );
}
