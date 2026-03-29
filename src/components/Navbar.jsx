import {
  Heart,
  LogOut,
  Menu,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

const navItems = [
  { label: "Menu", to: "/" },
  { label: "Favorites", to: "/favorites" },
  { label: "Cart", to: "/cart" },
  { label: "Checkout", to: "/checkout" },
];

export default function Navbar() {
  const { user, firstName, logout } = useAuth();
  const { cartCount, favoriteIds } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-ink text-white"
        : "text-stone-600 hover:bg-white hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[28px] border border-white/60 bg-white/80 px-4 py-3 shadow-panel backdrop-blur-xl sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-full transition hover:opacity-90"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-saffron-400 via-terracotta-500 to-basil-500 text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                Dhanushspices
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                Modern food ordering
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/favorites"
              className="relative rounded-full border border-stone-200 bg-white p-3 text-stone-600 transition hover:border-terracotta-300 hover:text-terracotta-600"
              aria-label="Favorites"
            >
              <Heart className="h-4 w-4" />
              {favoriteIds.length ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta-500 px-1 text-[11px] font-bold text-white">
                  {favoriteIds.length}
                </span>
              ) : null}
            </Link>

            <Link
              to="/cart"
              className="relative rounded-full border border-stone-200 bg-white p-3 text-stone-600 transition hover:border-saffron-300 hover:text-saffron-700"
              aria-label="Cart"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>

            {user ? (
              <>
                <div className="flex items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-basil-100 text-basil-700">
                    <UserRound className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                      Signed in
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      Hi, {firstName}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-600 transition hover:border-terracotta-300 hover:text-terracotta-600"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/auth?mode=login" className="spice-button-secondary">
                  Login
                </Link>
                <Link to="/auth?mode=signup" className="spice-button">
                  Sign up
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((currentState) => !currentState)}
            className="inline-flex rounded-full border border-stone-200 bg-white p-3 text-stone-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {isMenuOpen ? (
          <div className="mt-4 border-t border-stone-200 pt-4 lg:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={linkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-3 rounded-[24px] bg-stone-50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-600">
                  Favorites
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-terracotta-600">
                  {favoriteIds.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-600">Cart</span>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-ink">
                  {cartCount}
                </span>
              </div>

              {user ? (
                <>
                  <div className="rounded-[20px] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                      Signed in
                    </p>
                    <p className="mt-2 text-sm font-semibold text-ink">
                      Hi, {firstName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-200 px-4 py-3 text-sm font-semibold text-stone-600"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Link
                    to="/auth?mode=login"
                    onClick={() => setIsMenuOpen(false)}
                    className="spice-button-secondary"
                  >
                    Login
                  </Link>
                  <Link
                    to="/auth?mode=signup"
                    onClick={() => setIsMenuOpen(false)}
                    className="spice-button"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
