import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";

const HomePage = lazy(() => import("./pages/HomePage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));

const pageLoader = (
  <div className="section-shell flex min-h-[40vh] items-center justify-center text-sm font-semibold text-stone-500">
    Loading page...
  </div>
);

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-cream text-ink">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-hero-glow opacity-90" />
      <div className="pointer-events-none fixed left-[-120px] top-20 -z-10 h-72 w-72 rounded-full bg-saffron-200/40 blur-3xl" />
      <div className="pointer-events-none fixed bottom-0 right-[-120px] -z-10 h-80 w-80 rounded-full bg-basil-200/[0.45] blur-3xl" />

      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Suspense fallback={pageLoader}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/auth" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
