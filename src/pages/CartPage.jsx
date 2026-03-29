import Cart from "../components/Cart";

export default function CartPage() {
  return (
    <div className="space-y-8">
      <section className="section-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-saffron-700">
          Persistent cart
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Review your order
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
          Your cart is saved in localStorage, so quantity changes and selected
          dishes remain available after page refresh.
        </p>
      </section>

      <Cart />
    </div>
  );
}
