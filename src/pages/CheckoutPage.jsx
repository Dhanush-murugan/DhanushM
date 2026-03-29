import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";
import { formatCurrency } from "../utils/formatCurrency";
import { generateInvoicePdf } from "../utils/invoice";

export default function CheckoutPage() {
  const { user, firstName } = useAuth();
  const {
    cartList,
    subtotal,
    deliveryFee,
    tax,
    total,
    addOrder,
    clearCart,
  } = useShop();
  const [upiId, setUpiId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [successOrder, setSuccessOrder] = useState(null);

  useEffect(() => {
    if (user?.email && !upiId) {
      setUpiId(`${user.email.split("@")[0]}@upi`);
    }
  }, [user, upiId]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!user) {
      setError("Please log in before continuing to checkout.");
      return;
    }

    if (!cartList.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!upiId.includes("@")) {
      setError("Enter a demo UPI ID like dhanush@upi.");
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 1400);
      });

      const order = {
        id: `DSP-${Date.now().toString().slice(-6)}`,
        date: new Date().toISOString(),
        customerName: user.displayName || firstName,
        customerEmail: user.email || "guest@example.com",
        upiId,
        items: cartList,
        subtotal,
        deliveryFee,
        tax,
        total,
      };

      addOrder(order);
      setSuccessOrder(order);
      generateInvoicePdf(order);
      clearCart();
    } catch (checkoutError) {
      console.error(checkoutError);
      setError("The payment simulation was interrupted. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  }

  if (!user) {
    return (
      <section className="section-shell text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-basil-100 text-basil-700">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Sign in to continue
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
          Checkout is available after account login so the invoice can include
          your name and email.
        </p>
        <Link
          to="/auth?mode=login&redirect=/checkout"
          className="spice-button mt-6"
        >
          Open login page
        </Link>
      </section>
    );
  }

  if (successOrder) {
    return (
      <section className="section-shell text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-basil-100 text-basil-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Payment simulated successfully
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
          Your fake UPI payment is complete, and the invoice PDF has already been
          generated for this order.
        </p>

        <div className="mx-auto mt-8 max-w-xl rounded-[28px] bg-stone-50 p-6 text-left">
          <div className="flex items-center justify-between text-sm text-stone-500">
            <span>Order ID</span>
            <span className="font-semibold text-ink">{successOrder.id}</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
            <span>Customer</span>
            <span className="font-semibold text-ink">
              {successOrder.customerName}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
            <span>Total paid</span>
            <span className="font-semibold text-ink">
              {formatCurrency(successOrder.total)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => generateInvoicePdf(successOrder)}
            className="spice-button"
          >
            Download invoice again
          </button>
          <Link to="/" className="spice-button-secondary">
            Back to menu
          </Link>
        </div>
      </section>
    );
  }

  if (!cartList.length) {
    return (
      <section className="section-shell text-center">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Your cart is empty
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
          Add a few dishes first, then come back here to test the fake UPI
          payment flow and PDF invoice generation.
        </p>
        <Link to="/" className="spice-button mt-6">
          Go to menu
        </Link>
      </section>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr,0.95fr]">
      <section className="section-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-basil-700">
          Fake UPI payment
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Complete your demo checkout
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
          This is a simulation only. No real money is charged. Enter a sample UPI
          ID and generate an invoice after the fake payment succeeds.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-stone-700">
              Customer name
            </label>
            <input
              value={user.displayName || firstName}
              readOnly
              className="spice-input cursor-not-allowed bg-stone-50"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-stone-700">
              Email
            </label>
            <input
              value={user.email || ""}
              readOnly
              className="spice-input cursor-not-allowed bg-stone-50"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-stone-700">
              Demo UPI ID
            </label>
            <input
              value={upiId}
              onChange={(event) => setUpiId(event.target.value)}
              placeholder="dhanush@upi"
              className="spice-input"
            />
            <p className="mt-2 text-xs text-stone-500">
              Example values: <span className="font-semibold">dhanush@upi</span> or{" "}
              <span className="font-semibold">spices@ybl</span>
            </p>
          </div>

          <div className="rounded-[24px] border border-basil-100 bg-basil-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-basil-700">
              Demo note
            </p>
            <p className="mt-3 text-sm leading-7 text-basil-900">
              This button only simulates a payment success response so you can
              test the user flow and download a PDF invoice.
            </p>
          </div>

          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isProcessing}
            className="spice-button w-full"
          >
            {isProcessing ? "Processing fake payment..." : "Pay with demo UPI"}
          </button>
        </form>
      </section>

      <aside className="section-shell h-fit">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-600">
          Order summary
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
          {cartList.length} item(s) in this order
        </h2>

        <div className="mt-6 space-y-4">
          {cartList.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-[22px] bg-stone-50 p-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-20 rounded-[18px] object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-ink">{item.name}</h3>
                <p className="mt-1 text-sm text-stone-500">
                  Qty {item.quantity} | {formatCurrency(item.price)} each
                </p>
              </div>
              <p className="text-sm font-bold text-ink">
                {formatCurrency(item.quantity * item.price)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[24px] bg-[#1d1511] p-5 text-white">
          <div className="flex items-center justify-between text-sm text-white/80">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-white/80">
            <span>Delivery</span>
            <span>{formatCurrency(deliveryFee)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-white/80">
            <span>Tax</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="mt-4 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-base font-bold">
              <span>Total payable</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
