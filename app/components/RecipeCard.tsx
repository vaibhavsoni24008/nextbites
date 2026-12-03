import Link from "next/link";
import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipe/${recipe.id}`}
      className="card"
      aria-label={`View ${recipe.title} recipe`}
    >
      <div className="card-art" aria-hidden="true">
        {recipe.emoji}
      </div>
      <h2 className="card-title">{recipe.title}</h2>
      <div className="card-meta">
        <span>⏱ {recipe.minutes} min</span>
        <span>{recipe.difficulty}</span>
        <span>{recipe.cuisine}</span>
      </div>
    </Link>
  );
}