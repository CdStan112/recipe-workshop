import type { Recipe, RecipesResponse } from "./types/recipeTypes";

let url: string = "https://dummyjson.com/recipes";

export async function fetchRecipes(): Promise<Recipe[]> {
    const response = await fetch(`${url}?limit=30`)

    if (!response.ok) {
        throw new Error(`Ошибка сети: ${response.status}`);
    }

    const data: RecipesResponse = await response.json();
    return data.recipes;
}

export async function fetchRecipeById(id: number): Promise<Recipe> {
    const response = await fetch(`${url}/${id}`);

    if (!response.ok) {
        throw new Error(`Ошибка сети: ${response.status}`);
    }

    return response.json();
}

