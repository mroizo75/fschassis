"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { KartHero } from "@/components/hero/KartModelViewer";
import { products } from "@/data/catalog";
import { buildOrderSummary, formatNok, validateOrderRequest } from "@/lib/order";
import type { CartItem, OrderRequest, ProductCategory } from "@/types/store";

type CustomerFormState = Omit<OrderRequest, "items">;

const initialFormState: CustomerFormState = {
  customerName: "",
  email: "",
  phone: "",
  company: "",
  note: "",
};

const metrics = [
  { label: "Skreddersydde bygg", value: "100%" },
  { label: "Leverte løsninger", value: "500+" },
  { label: "Maks motorstøtte", value: "1000cc" },
];

const experiencePillars = [
  {
    title: "Kundevennlig Oppfølging",
    text: "Vi tar imot bestillingen din personlig, følger deg tett og sikrer riktig løsning fra start til levering.",
  },
  {
    title: "Motorsport-fokusert UX",
    text: "Stram navigasjon, raske valg og tydelig bestillingsflyt for både team og privatkunder.",
  },
  {
    title: "Forespørselsbasert checkout",
    text: "Klassisk handlekurv-opplevelse uten betaling i nettbutikken. Alt går til fakturaforespørsel.",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">("all");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [formState, setFormState] = useState<CustomerFormState>(initialFormState);
  const [submissionMessage, setSubmissionMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const filteredProducts = useMemo(
    () => products.filter((product) => activeCategory === "all" || product.category === activeCategory),
    [activeCategory],
  );

  const orderSummary = useMemo(() => buildOrderSummary(cartItems, products), [cartItems]);

  const addProductToCart = (productId: string): void => {
    setCartItems((previousItems) => {
      const existing = previousItems.find((item) => item.productId === productId);

      if (existing) {
        return previousItems.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...previousItems, { productId, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId: string, nextQuantity: number): void => {
    if (nextQuantity < 1) {
      setCartItems((previousItems) => previousItems.filter((item) => item.productId !== productId));
      return;
    }

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.productId === productId ? { ...item, quantity: nextQuantity } : item,
      ),
    );
  };

  const submitRequest = async (): Promise<void> => {
    const payload: OrderRequest = {
      ...formState,
      items: cartItems,
    };
    const validation = validateOrderRequest(payload);

    if (!validation.valid) {
      setSubmissionMessage(validation.reason);
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/order-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        code?: string;
        message?: string;
        requestId?: string;
      };

      if (!response.ok) {
        setSubmissionMessage(data.message ?? "Noe gikk galt ved innsending.");
        return;
      }

      setSubmissionMessage(
        `Forespørselen er sendt (${data.requestId}). Vi kontakter deg med tilbud, leveringstid og fakturadetaljer.`,
      );
      setCartItems([]);
      setFormState(initialFormState);
    } catch {
      setSubmissionMessage("Tilkoblingsfeil. Prøv igjen om et øyeblikk.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-x-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-25" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060a14]/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-end px-6 py-2.5">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="accent-ring rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-white/10"
          >
            Handlekurv ({orderSummary.itemCount})
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-6 pb-20 pt-10">
        <section className="space-y-10">
          <KartHero />

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div className="space-y-5">
              <h1 className="font-display text-5xl leading-[1.05] text-white sm:text-7xl">
                Bygget for fart.
                <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  Designet for dominans.
                </span>
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                Premium crosskarts og deler. Bestill i handlekurven og få tilbud på faktura.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#produkter"
                  className="rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Utforsk produkter
                </a>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Gå til forespørsel
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <article key={metric.label} className="glass-card rounded-2xl p-4 text-center">
                  <p className="font-display text-2xl text-white">{metric.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-300">{metric.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {experiencePillars.map((pillar) => (
            <article key={pillar.title} className="glass-card rounded-3xl p-6">
              <h2 className="font-display text-xl text-white">{pillar.title}</h2>
              <p className="mt-3 text-slate-300">{pillar.text}</p>
            </article>
          ))}
        </section>

        <section id="produkter" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/55">Katalog</p>
              <h2 className="font-display text-4xl text-white">Komplette karter og performance-deler</h2>
            </div>
            <div className="flex gap-2 rounded-full border border-white/10 bg-white/5 p-1">
              {[
                { key: "all", label: "Alle" },
                { key: "chassis", label: "Hele karter" },
                { key: "parts", label: "Deler" },
              ].map((option) => (
                <button
                  type="button"
                  key={option.key}
                  onClick={() => setActiveCategory(option.key as ProductCategory | "all")}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === option.key
                      ? "bg-white text-slate-900"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <article key={product.id} className="glass-card overflow-hidden rounded-3xl">
                <div className="relative h-44">
                  {product.imagePath ? (
                    <Image
                      src={product.imagePath}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  ) : (
                    <div className={`h-full bg-gradient-to-br ${product.imageGradient}`} />
                  )}
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">{product.subtitle}</p>
                    <h3 className="mt-1 font-display text-2xl text-white">{product.name}</h3>
                  </div>
                  <p className="text-sm text-slate-300">{product.description}</p>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-lg font-bold text-white">{formatNok(product.priceNok)}</p>
                      <p className="text-xs text-white/60">Levering: {product.leadTime}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addProductToCart(product.id)}
                      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-orange-300"
                    >
                      Legg i kurv
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <aside
        className={`fixed right-0 top-0 z-50 h-dvh w-full max-w-md overflow-y-auto overscroll-y-contain border-l border-white/10 bg-[#060b16]/95 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">Checkout</p>
            <h2 className="font-display text-3xl text-white">Bestilling på forespørsel</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="rounded-full border border-white/20 px-3 py-1 text-white/80 transition hover:bg-white/10"
          >
            Lukk
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {orderSummary.lines.length < 1 ? (
            <p className="rounded-2xl border border-dashed border-white/20 p-4 text-sm text-slate-300">
              Handlekurven er tom. Legg til produkter for å sende forespørsel.
            </p>
          ) : (
            orderSummary.lines.map((line) => (
              <article key={line.product.id} className="glass-card rounded-2xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{line.product.name}</p>
                    <p className="text-xs text-white/55">{formatNok(line.product.priceNok)} per stk</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(line.product.id, line.quantity - 1)}
                      className="rounded-md border border-white/20 px-2 py-1 text-sm text-white"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-sm text-white">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(line.product.id, line.quantity + 1)}
                      className="rounded-md border border-white/20 px-2 py-1 text-sm text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold text-orange-300">{formatNok(line.lineTotalNok)}</p>
              </article>
            ))
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4">
          <div className="flex items-center justify-between text-sm text-slate-300">
            <span>Antall varer</span>
            <span>{orderSummary.itemCount}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-lg font-bold text-white">
            <span>Estimat total</span>
            <span>{formatNok(orderSummary.totalNok)}</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Ingen betaling nå. Dette sendes som forespørsel og bekreftes med faktura.
          </p>
        </div>

        <form className="mt-6 space-y-3" onSubmit={(event) => event.preventDefault()}>
          <input
            type="text"
            value={formState.customerName}
            onChange={(event) =>
              setFormState((previous) => ({ ...previous, customerName: event.target.value }))
            }
            placeholder="Navn"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-orange-400/70"
          />
          <input
            type="email"
            value={formState.email}
            onChange={(event) => setFormState((previous) => ({ ...previous, email: event.target.value }))}
            placeholder="E-post"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-orange-400/70"
          />
          <input
            type="tel"
            value={formState.phone}
            onChange={(event) => setFormState((previous) => ({ ...previous, phone: event.target.value }))}
            placeholder="Telefon"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-orange-400/70"
          />
          <input
            type="text"
            value={formState.company}
            onChange={(event) => setFormState((previous) => ({ ...previous, company: event.target.value }))}
            placeholder="Firma (valgfritt)"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-orange-400/70"
          />
          <textarea
            value={formState.note}
            onChange={(event) => setFormState((previous) => ({ ...previous, note: event.target.value }))}
            placeholder="Melding / spesielle ønsker"
            rows={3}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-orange-400/70"
          />
          <button
            type="button"
            onClick={submitRequest}
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-4 py-3 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sender..." : "Send bestillingsforespørsel"}
          </button>
        </form>

        {submissionMessage ? (
          <p className="mt-4 rounded-xl border border-orange-300/30 bg-orange-500/10 px-4 py-3 text-sm text-orange-100">
            {submissionMessage}
          </p>
        ) : null}
      </aside>

      {isCartOpen ? (
        <button
          type="button"
          aria-label="Lukk handlekurv"
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-40 bg-black/60"
        />
      ) : null}
    </div>
  );
}
