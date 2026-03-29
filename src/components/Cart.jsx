import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function Cart({ showCheckoutAction = true }) {
  const {
    cartList,
    subtotal,
    tax,
    deliveryFee,
    total,
    clearCart,
    decreaseQuantity,
    addToCart,
    removeFromCart,
  } = useShop();

  if (!cartList.length) {
    return (
      <div className="section-shell text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-saffron-100 text-saffron-700">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="mt-5 font-display text-3xl font-semibold text-ink">
          Your cart is empty
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
          Add a few signature dishes to start your order. Your cart stays saved
          even after refresh.
        </p>
        <Link to="/" className="spice-button mt-6">
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr,0.7fr]">
      <section className="section-shell">
        <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              Saved locally
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              Your selected dishes
            </h2>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center justify-center rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-600 transition hover:border-terracotta-300 hover:text-terracotta-600"
          >
            Clear cart
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {cartList.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-[24px] border border-white/70 bg-white/90 p-4 shadow-panel sm:flex-row"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-full rounded-[20px] object-cover sm:w-32"
              />

              <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-stone-500">
                    {formatCurrency(item.price)} each
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center rounded-full border border-stone-200 bg-stone-50 p-1">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      className="rounded-full p-2 text-stone-600 transition hover:bg-white"
                      aria-label={`Decrease ${item.name}`}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-10 text-center text-sm font-bold text-ink">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                      className="rounded-full p-2 text-stone-600 transition hover:bg-white"
                      aria-label={`Increase ${item.name}`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="min-w-24 text-right">
                    <p className="text-sm font-bold text-ink">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-full border border-stone-200 p-2 text-stone-500 transition hover:border-terracotta-300 hover:text-terracotta-600"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="section-shell h-fit">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-basil-700">
          Bill summary
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
          Ready when you are
        </h3>

        <div className="mt-6 space-y-4 rounded-[24px] bg-stone-50 p-5">
          <div className="flex items-center justify-between text-sm text-stone-600">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-stone-600">
            <span>Delivery</span>
            <span>{formatCurrency(deliveryFee)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-stone-600">
            <span>Tax</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="border-t border-dashed border-stone-200 pt-4">
            <div className="flex items-center justify-between text-base font-bold text-ink">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {showCheckoutAction ? (
          <Link to="/checkout" className="spice-button mt-6 w-full gap-2">
            Continue to checkout
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}

        <p className="mt-4 text-xs leading-6 text-stone-500">
          Payment is simulated for demo use only. No real UPI charge is made.
        </p>
      </aside>
    </div>
  );
}
