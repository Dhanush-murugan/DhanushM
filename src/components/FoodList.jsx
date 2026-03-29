import { startTransition, useDeferredValue } from "react";
import { Search } from "lucide-react";
import FoodCard from "./FoodCard";

export default function FoodList({
  foods,
  isLoading,
  searchTerm,
  activeCategory,
  onSearchChange,
  onCategoryChange,
  emptyTitle,
  emptyText,
  sectionId,
}) {
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const categories = ["All", ...new Set(foods.map((food) => food.category))];
  const normalizedSearch = deferredSearchTerm.trim().toLowerCase();

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      activeCategory === "All" || food.category === activeCategory;
    const matchesSearch =
      !normalizedSearch ||
      [food.name, food.category, food.description]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id={sectionId} className="space-y-6">
      <div className="glass-panel mx-auto flex w-full items-center gap-3 px-4 py-3 sm:max-w-md">
        <Search className="h-5 w-5 text-stone-400" />
        <input
          value={searchTerm}
          onChange={(event) =>
            startTransition(() => onSearchChange(event.target.value))
          }
          className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400"
          placeholder="Search biryani, curry, dessert..."
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeCategory === category
                ? "bg-ink text-white shadow-soft"
                : "border border-stone-200 bg-white/80 text-stone-600 hover:border-saffron-300 hover:text-saffron-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">
          {isLoading
            ? "Loading dishes..."
            : `${filteredFoods.length} dishes ready to explore`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[28px] border border-white/60 bg-white/70 shadow-panel"
            >
              <div className="h-52 animate-pulse bg-stone-200" />
              <div className="space-y-4 p-5">
                <div className="h-5 w-2/3 animate-pulse rounded-full bg-stone-200" />
                <div className="h-4 w-full animate-pulse rounded-full bg-stone-100" />
                <div className="h-4 w-5/6 animate-pulse rounded-full bg-stone-100" />
                <div className="h-12 animate-pulse rounded-2xl bg-stone-100" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredFoods.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      ) : (
        <div className="section-shell text-center">
          <h3 className="font-display text-2xl font-semibold text-ink">
            {emptyTitle}
          </h3>
          <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
            {emptyText}
          </p>
        </div>
      )}
    </section>
  );
}
