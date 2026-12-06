
import Link from "next/link";
import { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipes/${recipe.id}`}>
      <div className="border border-gray rounded-lg">
        <h2 className="flex justify-center text-[20px]">{recipe.name}</h2>
        <p className="flex justify-center">{recipe.cuisine}</p>
        <br />
        <hr />
        <p className="flex justify-center">{recipe.minutes} minutes to munch</p>
      </div>
    </Link>
  );
}
