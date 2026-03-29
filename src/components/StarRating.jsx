import { useState } from "react";
import { Star } from "lucide-react";

export default function StarRating({ value = 0, onRate }) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const activeRating = hoveredRating || value;

  return (
    <div
      className="flex items-center gap-1"
      onMouseLeave={() => setHoveredRating(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="rounded-full p-1 transition hover:scale-105"
          onMouseEnter={() => setHoveredRating(star)}
          onClick={() => onRate(star)}
          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
        >
          <Star
            className={`h-4 w-4 ${
              activeRating >= star
                ? "fill-amber-400 stroke-amber-400"
                : "stroke-stone-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
