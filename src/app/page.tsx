"use client";

import React, { useState } from "react";
import { PRODUCTS, STORE_CONFIG, Product } from "../data/products";

interface CartItem {
  product: Product;
  variant: string;
  qty: number;
}

export default function StorePage() {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.variants[0]]))
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Gujranwala Cantt");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "RAAST">("COD");
  const [botField, setBotField] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<{ id: string; waUrl: string } | null>(null);

  const addToCart = (product: Product) => {
    const variant = selectedVariants[product.id] || product.variants[0];
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.variant === variant);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { product, variant, qty: 1 }];
    });
  };

  const removeFromCart = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping =
    subtotal === 0 ||
    (STORE_CONFIG.freeShippingAbove === 0 && STORE_CONFIG.shippingFee === 0) ||
    subtotal >= STORE_CONFIG.freeShippingAbove
      ? 0
      : STORE_CONFIG.shippingFee;
  const total = subtotal + shipping;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (cart.length === 0) return setError("Please add at least 1 item to your cart.");

    const cleanPhone = phone.replace(/[\s-]/g, "").replace(/^\+92/, "0");
    if (!/^03[0-9]{9}$/.test(cleanPhone)) {
      return setError("Enter a valid 11-digit Pakistani mobile number (e.g., 03187258758).");
    }

    const itemsSummary = cart.map((i) => `${i.product.name} (${i.variant}) x${i.qty}`).join(", ");
    setLoading(true);

    const webhookUrl = (process.env.NEXT_PUBLIC_ORDER_WEBHOOK_URL || "https://script.google.com/macros/s/AKfycby0s4gcX4QJSy8omwLc3-9OveSX-M-F4J810V8t4Ja5PnP32jHSw7KK5TEjdR2wUDxr/exec").trim();
    const waFallbackText = encodeURIComponent(
      `Assalam-o-Alaikum MyCarVibe! Placing COD order:\n` +
        `Name: ${name}\n` +
        `Phone: ${cleanPhone}\n` +
        `City: ${city}\n` +
        `Address: ${address}\n` +
        `Items: ${itemsSummary}\n` +
        `Total: PKR ${total.toLocaleString()} (${paymentMethod})`
    );
    const waFallbackUrl = `https://wa.me/923187258758?text=${waFallbackText}`;

    if (!webhookUrl.startsWith("https://script.google.com/macros/s/")) {
      setError("Order logging is temporarily offline. Opening WhatsApp to send your order.");
      window.open(waFallbackUrl, "_blank", "noopener,noreferrer");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          customerName: name,
          phone: cleanPhone,
          city,
          address,
          items: itemsSummary,
          paymentMethod,
          totalPkr: total,
          botField,
        }),
      });

      const json = await res.json();
      if (json.status !== "success") throw new Error(json.message || "Order failed");

      const waText = encodeURIComponent(
        `Assalam-o-Alaikum ${STORE_CONFIG.brandName}! Confirming my order:\n` +
          `Order ID: ${json.orderId}\n` +
          `Name: ${name}\n` +
          `City: ${city}\n` +
          `Address: ${address}\n` +
          `Items: ${itemsSummary}\n` +
          `Total: PKR ${total.toLocaleString()} (${paymentMethod})`
      );

      setConfirmedOrder({
        id: json.orderId,
        waUrl: `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${waText}`,
      });
      setCart([]);
      setName("");
      setPhone("");
      setAddress("");
    } catch {
      setError("Could not submit order. Please check your internet or message us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="bg-emerald-600 text-white text-center text-xs sm:text-sm py-2 px-4 font-medium">
        Same-Day Gujranwala Cantt Hand-Delivery &bull; Pay Cash on Delivery
      </div>

      <header className="max-w-6xl mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">{STORE_CONFIG.brandName}</h1>
        <p className="text-slate-400 mt-2 text-sm sm:text-base">{STORE_CONFIG.tagline}</p>
      </header>

      <div className="max-w-6xl mx-auto px-4 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative">
                <img src={p.image} alt={p.name} className="w-full h-56 object-cover bg-slate-800" />
                {p.badge && (
                  <span className="absolute top-3 left-3 bg-emerald-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full">
                    {p.badge}
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h2 className="font-semibold text-base text-white">{p.name}</h2>
                <p className="text-slate-400 text-xs mt-1">{p.description}</p>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-emerald-400">
                    PKR {p.price.toLocaleString()}
                  </span>
                  {p.oldPrice && (
                    <span className="text-xs text-slate-500 line-through">
                      PKR {p.oldPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {p.variants.map((v) => {
                    const active = (selectedVariants[p.id] || p.variants[0]) === v;
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setSelectedVariants((prev) => ({ ...prev, [p.id]: v }))}
                        className={`px-2.5 py-1 text-xs rounded-lg border font-medium transition ${
                          active
                            ? "bg-white text-slate-950 border-white"
                            : "bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500"
                        }`}
                      >
                        {v}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(p)}
                  className="mt-4 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl text-sm transition"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sticky top-6">
            <h2 className="text-lg font-bold text-white mb-4">Order Summary &amp; Checkout</h2>

            {confirmedOrder ? (
              <div className="bg-emerald-950/60 border border-emerald-700 rounded-xl p-4 text-center">
                <p className="font-bold text-emerald-300 text-base">Order Received!</p>
                <p className="text-xs text-slate-300 mt-1">Order ID: {confirmedOrder.id}</p>
                <p className="text-xs text-slate-400 mt-2">
                  Tap below to confirm your address on WhatsApp for fast delivery:
                </p>
                <a
                  href={confirmedOrder.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-xl text-sm"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedOrder(null)}
                  className="mt-3 text-xs text-slate-400 underline"
                >
                  Place another order
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-3">
                {cart.length === 0 ? (
                  <p className="text-xs text-slate-400 bg-slate-950 border border-slate-800 rounded-xl p-3">
                    Your cart is empty. Add a product to order.
                  </p>
                ) : (
                  <div className="space-y-2 bg-slate-950 border border-slate-800 rounded-xl p-3">
                    {cart.map((item, idx) => (
                      <div key={`${item.product.id}-${item.variant}`} className="flex justify-between items-center text-xs gap-2">
                        <span className="text-slate-200">
                          {item.product.name} ({item.variant}) x{item.qty}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-emerald-400 font-semibold">
                            PKR {(item.product.price * item.qty).toLocaleString()}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(idx)}
                            className="text-slate-500 hover:text-red-400"
                          >
                            &times;
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="border-t border-slate-800 pt-2 flex justify-between text-xs text-slate-400">
                      <span>Delivery</span>
                      <span>{shipping === 0 ? "FREE" : `PKR ${shipping}`}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white">
                      <span>Total Payable</span>
                      <span>PKR {total.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />

                <input
                  type="tel"
                  required
                  placeholder="WhatsApp Mobile (03XXXXXXXXX)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />

                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  {STORE_CONFIG.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <textarea
                  required
                  rows={2}
                  placeholder="Complete Address / Sector / Landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />

                <div className="flex gap-2">
                  {(["COD", "RAAST"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition ${
                        paymentMethod === m
                          ? "bg-emerald-600 text-white border-emerald-500"
                          : "bg-slate-950 text-slate-400 border-slate-700"
                      }`}
                    >
                      {m === "COD" ? "Cash on Delivery" : "Raast (Soon)"}
                    </button>
                  ))}
                </div>

                {error && <p className="text-xs text-red-400">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold py-3 rounded-xl text-sm transition"
                >
                  {loading ? "Placing Order..." : "Place Order (COD)"}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}


