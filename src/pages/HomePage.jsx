import { useState } from "react";
import FoodList from "../components/FoodList";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

export default function HomePage() {
  const { firstName } = useAuth();
  const { foods, isLoadingFoods } = useShop();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="space-y-8">
      <section className="section-shell text-center">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Hi, {firstName}
        </h1>
      </section>

      <FoodList
        sectionId="menu"
        foods={foods}
        isLoading={isLoadingFoods}
        title="Pick your next favorite plate"
        subtitle="Search across the menu, filter by category, save favorites, and rate dishes directly from each card."
        searchTerm={searchTerm}
        activeCategory={activeCategory}
        onSearchChange={setSearchTerm}
        onCategoryChange={setActiveCategory}
        emptyTitle="No dishes match this filter"
        emptyText="Try another keyword or switch the category to All to see the complete menu."
      />
    </div>
  );
}
