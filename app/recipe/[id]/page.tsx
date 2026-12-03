import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    return notFound();
  }

  return (
    <main className="container">
      <article className="recipe-detail">
        <Link href="/" className="back-link">
          ← Back to all recipes
        </Link>

        <header className="detail-hero">
          <div className="detail-emoji" aria-hidden="true">
            {recipe.emoji}
          </div>
          <h1>{recipe.title}</h1>
          <div className="card-meta">
            <span>⏱ {recipe.minutes} min</span>
            <span>{recipe.difficulty}</span>
            <span>{recipe.cuisine}</span>
          </div>
        </header>

        <div className="detail-sections">
          <section className="detail-section">
            <h2>Ingredients</h2>
            <ul className="detail-list">
              {recipe.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>Steps</h2>
            <ol className="detail-list">
              {recipe.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}