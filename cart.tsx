"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { addToCartAction, getCartAction, removeCartLineAction, updateCartQtyAction } from "@/actions/shop";
import { formatFCFA, FREE_SHIPPING_FROM, type CartLine } from "@/lib/shop-config";

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  ready: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (productId: number, quantity?: number) => Promise<boolean>;
  setQuantity: (lineId: number, quantity: number) => Promise<void>;
  removeLine: (lineId: number) => Promise<void>;
  refresh: () => Promise<void>;
  notify: (message: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé à l’intérieur de CartProvider");
  return ctx;
}

// Le panier est persistant : il est stocké en base (visiteur ou compte) et rechargé à chaque visite.
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const refresh = useCallback(async () => {
    try {
      setLines(await getCartAction());
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    refresh().catch(() => setReady(true));
  }, [refresh]);

  const addItem = useCallback(
    async (productId: number, quantity = 1) => {
      const res = await addToCartAction(productId, quantity);
      setLines(res.lines);
      if (!res.ok) {
        notify(res.error ?? "Impossible d’ajouter ce produit.");
        return false;
      }
      setOpen(true);
      return true;
    },
    [notify],
  );

  const setQuantity = useCallback(
    async (lineId: number, quantity: number) => {
      const res = await updateCartQtyAction(lineId, quantity);
      setLines(res.lines);
      if (!res.ok && res.error) notify(res.error);
    },
    [notify],
  );

  const removeLine = useCallback(async (lineId: number) => {
    const res = await removeCartLineAction(lineId);
    setLines(res.lines);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal: lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
      ready,
      open,
      setOpen,
      addItem,
      setQuantity,
      removeLine,
      refresh,
      notify,
    }),
    [lines, ready, open, addItem, setQuantity, removeLine, refresh, notify],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm text-white shadow-xl">
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const { open, setOpen, lines, count, subtotal } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none invisible"}`}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Votre panier"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <h2 className="font-display text-xl text-ink">
            Votre panier <span className="font-sans text-sm text-stone-500">({count})</span>
          </h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le panier" className="rounded-full p-2 hover:bg-stone-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-xl text-ink">Votre panier est vide</p>
              <p className="mt-2 text-sm text-stone-500">Découvrez nos sacs et trouvez celui qui vous ressemble.</p>
              <Link href="/boutique" onClick={() => setOpen(false)} className="btn-primary mt-6">
                Voir la boutique
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {lines.map((line) => (
                <CartLineItem key={line.id} line={line} />
              ))}
            </ul>
          )}
        </div>
        {lines.length > 0 && (
          <div className="space-y-3 border-t border-stone-200 px-5 py-5">
            <div className="flex justify-between text-sm">
              <span className="text-stone-600">Sous-total</span>
              <span className="font-semibold">{formatFCFA(subtotal)}</span>
            </div>
            <p className="text-xs text-stone-500">Frais de livraison et réductions calculés à l’étape suivante.</p>
            <Link href="/paiement" onClick={() => setOpen(false)} className="btn-primary w-full">
              Passer la commande
            </Link>
            <Link href="/panier" onClick={() => setOpen(false)} className="block text-center text-sm font-medium text-brand hover:underline">
              Voir le panier complet
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

function CartLineItem({ line }: { line: CartLine }) {
  const { setQuantity, removeLine } = useCart();
  const [busy, setBusy] = useState(false);

  const change = async (quantity: number) => {
    setBusy(true);
    await setQuantity(line.id, quantity);
    setBusy(false);
  };

  return (
    <li className="flex gap-4">
      <Link href={`/produit/${line.slug}`} className="shrink-0">
        <img src={line.imageUrl} alt={line.name} className="h-24 w-20 rounded-xl bg-stone-100 object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/produit/${line.slug}`} className="block truncate font-medium text-ink hover:text-brand">
              {line.name}
            </Link>
            <p className="text-xs text-stone-500">
              {line.color} · {formatFCFA(line.price)}
            </p>
          </div>
          <button type="button" onClick={() => removeLine(line.id)} aria-label={`Retirer ${line.name}`} className="rounded-full p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center rounded-full border border-stone-300">
            <button type="button" disabled={busy || line.quantity <= 1} onClick={() => change(line.quantity - 1)} aria-label="Diminuer la quantité" className="p-2 disabled:opacity-30">
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-medium">{line.quantity}</span>
            <button type="button" disabled={busy || line.quantity >= line.stock} onClick={() => change(line.quantity + 1)} aria-label="Augmenter la quantité" className="p-2 disabled:opacity-30">
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="text-sm font-semibold">{formatFCFA(line.price * line.quantity)}</span>
        </div>
      </div>
    </li>
  );
}

export function CartPageView() {
  const { lines, subtotal, count, ready } = useCart();
  if (!ready) return <p className="py-20 text-center text-stone-500">Chargement de votre panier…</p>;
  if (lines.length === 0) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-2xl text-ink">Votre panier est vide</h2>
        <p className="mt-2 text-sm text-stone-600">Vos coups de cœur vous attendent dans la boutique.</p>
        <Link href="/boutique" className="btn-primary mt-6">
          Découvrir la boutique
        </Link>
      </div>
    );
  }
  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="card space-y-5 p-5">
        {lines.map((line) => (
          <CartLineItem key={line.id} line={line} />
        ))}
      </ul>
      <aside className="card h-fit space-y-4 p-6">
        <h2 className="font-display text-xl text-ink">Récapitulatif</h2>
        <div className="flex justify-between text-sm">
          <span>Sous-total ({count} article{count > 1 ? "s" : ""})</span>
          <strong>{formatFCFA(subtotal)}</strong>
        </div>
        <p className="text-xs text-stone-500">
          {remaining > 0 ? `Plus que ${formatFCFA(remaining)} pour bénéficier de la livraison offerte à domicile.` : "Livraison à domicile offerte sur cette commande."}
        </p>
        <Link href="/paiement" className="btn-primary w-full">
          Passer la commande
        </Link>
        <Link href="/boutique" className="block text-center text-sm font-medium text-brand hover:underline">
          Continuer mes achats
        </Link>
      </aside>
    </div>
  );
}
