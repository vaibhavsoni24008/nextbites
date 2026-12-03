"use client";

import { useState } from "react";
import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleRecipes = recipes.filter((recipe) =>
    (recipe.title + " " + recipe.cuisine)
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <main className="container">
      <section className="hero">
        <h1>Find your next bite.</h1>
        <p>Simple, tasty recipes ready whenever you are.</p>
      </section>

      <section aria-label="Recipe search and list">
        <div className="search-wrap">
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search recipes or cuisines…"
            aria-label="Search recipes or cuisines"
          />
        </div>

        {visibleRecipes.length === 0 ? (
          <p className="empty">
            No recipes match “{query}”. Try another search.
          </p>
        ) : (
          <div className="grid">
            {visibleRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}