import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";
export function generateStaticParams() {
    return recipes.map((recipe) => ({ id: String(recipe.id) }));
}
export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const recipe = getRecipe({ id: Number(id) });
    if (!recipe) {
        notFound();
    }
    return (
        <div>
            <br />
            <br />
            <h1>{recipe.name}</h1>
            <p>{recipe.cuisine}</p>
            <hr />
            <p>{recipe.minutes} mins to prepare</p>
            <br />
            <br />
            <h2>Ingredients</h2>
            <br />
            <ul className="list-disc list-inside">
                {recipe.ingredients.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <br />
            <br />
            <h2>Preparation</h2>
            <br />
            <ol className="list-decimal list-inside">
                {recipe.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
        </div >
    )
}