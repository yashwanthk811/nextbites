export type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  minutes: number;
  ingredients: string[];
  steps: string[];
};

export function getRecipe({ id }: { id: number }): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
export const recipes: Recipe[] = [
  {
    id: 1,
    name: "Cheeseburst Pizza",
    cuisine: "Italian",
    minutes: 60,
    ingredients: [
      "1.5 cups all-purpose flour",
      "1 teaspoon instant yeast",
      "1 tablespoon sugar",
      "1 teaspoon salt",
      "1 cup warm water",
      "2 tablespoons olive oil",
      "1 cup shredded mozzarella cheese",
      "1/2 cup grated parmesan cheese",
    ],
    steps: [
      "In a large bowl, combine the flour, yeast, sugar, and salt.",
      "Add the warm water and olive oil, and mix until a dough forms.",
      "Knead the dough on a floured surface for 5-7 minutes.",
      "Place the dough in a greased bowl, cover it with a damp cloth, and let it rise for 1 hour.",
      "Preheat the oven to 475°F (245°C).",
      "Roll out the dough on a floured surface to fit your pizza pan.",
      "Transfer the dough to the pan and add your desired toppings.",
      "Bake for 12-15 minutes, or until the crust is golden brown.",
      "Serve with a side of marinara sauce for dipping.",
    ],
  },
  {
    id: 2,
    name: "Neapolitan Pizza",
    cuisine: "American",
    minutes: 45,
    ingredients: [
      "1.5 cups all-purpose flour",
      "1 teaspoon instant yeast",
      "1 tablespoon sugar",
      "1 teaspoon salt",
      "1 cup warm water",
      "2 tablespoons olive oil",
      "1 cup shredded mozzarella cheese",
      "1/2 cup grated parmesan cheese",
    ],
    steps: [
      "In a large bowl, combine the flour, yeast, sugar, and salt.",
      "Add the warm water and olive oil, and mix until a dough forms.",
      "Knead the dough on a floured surface for 5-7 minutes.",
      "Place the dough in a greased bowl, cover it with a damp cloth, and let it rise for 1 hour.",
      "Preheat the oven to 475°F (245°C).",
      "Roll out the dough on a floured surface to fit your pizza pan.",
      "Transfer the dough to the pan and add your desired toppings.",
      "Bake for 12-15 minutes, or until the crust is golden brown.",
      "Serve with a side of marinara sauce for dipping.",
    ],
  },
  {
    id: 3,
    name: "Pasta Alfredo",
    cuisine: "Italian",
    minutes: 120,
    ingredients: [
      "1 pound fettuccine pasta",
      "1 cup heavy cream",
      "1/2 cup grated parmesan cheese",
      "2 cloves garlic, minced",
      "2 tablespoons butter",
      "Salt and pepper to taste",
    ],
    steps: [
      "Cook the fettuccine pasta according to the package instructions.",
      "In a large pan, melt the butter and sauté the garlic until fragrant.",
      "Add the heavy cream and bring to a simmer.",
      "Stir in the parmesan cheese until melted and smooth.",
      "Season with salt and pepper to taste.",
      "Toss the cooked pasta in the Alfredo sauce.",
      "Serve immediately with additional parmesan cheese on top. Enjoy while hot!",
    ]
  },
  {
    id: 4,
    name: "Big Mac",
    cuisine: "American",
    minutes: 40,
    ingredients: [
      "2 meat/meat-adjacent patties",
      "Special secret sauce",
      "2 slices of lettuce",
      "2 slices of tomato",
      "1 slice of onion",
      "2 slices of cheese",
      "1 sesame seed bun",],
    steps: [
      "Assemble the burger by placing the patties on the bottom half of the bun.",
      "Add the special sauce, lettuce, tomato, onion, and cheese.",
      "Top with the other half of the bun.",
      "Serve with some roasted sesame seeds on top of the bun. Enjoy!",
    ]
  },
];
