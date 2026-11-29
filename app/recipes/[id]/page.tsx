import { notFound } from "next/navigation";
import { getRecipe } from "../../data/recipes";
export const instant = false;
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
            <br />
            <br />
            <h2>Ingredients</h2>
            <br />
            <ul>
                {recipe.ingredients.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <br />
            <br />
            <h2>Preparation</h2>
            <br />
            <ol>
                {recipe.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
        </div >
    )
}