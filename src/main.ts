import './styles.css';

import { fetchRecipes } from './api';
import type { Recipe } from './types/recipeTypes';
import { createRecipeCard } from './templates/recipe';


const gridEl = document.querySelector<HTMLElement>('.recipes__grid');
const countEl = document.querySelector<HTMLElement>('.recipes__count');
const searchInput = document.querySelector<HTMLInputElement>('.search-form__input');
const searchForm = document.querySelector<HTMLFormElement>('.search-form');

let allRecipes: Recipe[] = [];

function renderRecipes(recipes: Recipe[]): void {
    if (!gridEl) return;

    if (countEl) {
        countEl.textContent = `Найдено рецептов: ${recipes.length}`
    }
    gridEl.innerHTML = recipes.map(createRecipeCard).join('');

}

if (searchInput) {
    searchInput.addEventListener('input', () => {
        if (allRecipes.length === 0) return;
        const query = searchInput.value.trim().toLowerCase();

        const filtered = allRecipes.filter((recipe) =>
            recipe.name.toLowerCase().includes(query)
        );

        renderRecipes(filtered);
    });
}

if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
    });

    searchForm.addEventListener('reset', () => {
        if (allRecipes.length === 0) return;
        renderRecipes(allRecipes);
    });
}

async function init(): Promise<void> {

    if (searchInput) searchInput.disabled = true;

    try {
        allRecipes = await fetchRecipes();
        if (searchInput) searchInput.disabled = false;
        renderRecipes(allRecipes);
    } catch (error) {
        if (countEl) {
            countEl.textContent = 'Не удалось загрузить рецепты. Попробуйте обновить страницу.';
        }
        console.error(error);
    }
}

init();