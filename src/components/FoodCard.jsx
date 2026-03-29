import { Clock3, Heart, Plus } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { formatCurrency } from "../utils/formatCurrency";
import StarRating from "./StarRating";

export default function FoodCard({ food }) {
  const {
    addToCart,
    cartItems,
    favoriteIds,
    ratings,
    setFoodRating,
    toggleFavorite,
  } = useShop();

  const isFavorite = favoriteIds.includes(food.id);
  const quantityInCart = cartItems[food.id] || 0;
  const currentRating = ratings[food.id] || Math.round(food.rating);

  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/60 bg-white/90 shadow-panel transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative h-52 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-700">
            {food.category}
          </span>

          <button
            type="button"
            onClick={() => toggleFavorite(food.id)}
            className={`rounded-full border p-2 backdrop-blur transition ${
              isFavorite
                ? "border-terracotta-400 bg-terracotta-500 text-white"
                : "border-white/70 bg-white/75 text-stone-700"
            }`}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`}
            />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 rounded-full bg-[#1d1511]/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {food.spiceLevel} spice
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">
              {food.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {food.description}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl bg-saffron-50 px-3 py-2 text-sm font-bold text-saffron-700">
            {formatCurrency(food.price)}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <Clock3 className="h-4 w-4 text-basil-600" />
            <span>{food.prepTime}</span>
            <span className="rounded-full bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-600">
              {food.rating.toFixed(1)} popular
            </span>
          </div>

          <div className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-600">
            {quantityInCart > 0 ? `${quantityInCart} in cart` : "Fresh pick"}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl bg-stone-50 px-3 py-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
              Your rating
            </p>
            <div className="mt-1 flex items-center gap-2">
              <StarRating
                value={currentRating}
                onRate={(rating) => setFoodRating(food.id, rating)}
              />
              <span className="text-xs font-semibold text-stone-500">
                {currentRating}.0
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => addToCart(food.id)}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-saffron-600"
          >
            <Plus className="h-4 w-4" />
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
