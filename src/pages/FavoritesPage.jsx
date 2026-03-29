import { Heart } from "lucide-react";
import { useState } from "react";
import FoodList from "../components/FoodList";
import { useShop } from "../context/ShopContext";

export default function FavoritesPage() {
  const { favoriteFoods, isLoadingFoods } = useShop();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="space-y-8">
      <section className="section-shell">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-terracotta-100 p-3 text-terracotta-600">
            <Heart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              Saved picks
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Your favorite dishes
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
              Heart the dishes you want to come back to. Favorites stay stored
              locally so the list is still there after refresh.
            </p>
          </div>
        </div>
      </section>

      <FoodList
        foods={favoriteFoods}
        isLoading={isLoadingFoods}
        title="Favorites collection"
        subtitle="Search your saved dishes or filter them by category."
        searchTerm={searchTerm}
        activeCategory={activeCategory}
        onSearchChange={setSearchTerm}
        onCategoryChange={setActiveCategory}
        emptyTitle="No favorites saved yet"
        emptyText="Tap the heart button on any food card to build your personal shortlist."
      />
    </div>
  );
}
