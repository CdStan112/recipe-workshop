import './styles.css';
import { fetchRecipeById } from './api';
import type { Recipe } from './types/recipeTypes';
import { createDishTop, createDishBottom } from './templates/dishContent';

const dishTitle = document.querySelector<HTMLElement>('.dish__title');
const topContainer = document.querySelector<HTMLElement>('.dish__top');
const bottomContainer = document.querySelector<HTMLElement>('.dish__bottom');

const params = new URLSearchParams(window.location.search);
const idParam = params.get('id');
const recipeId = Number(idParam);

function renderTitle(recipe: Recipe): void {
    if (!dishTitle) return;
    dishTitle.textContent = recipe.name;
}

function renderTop(recipe: Recipe): void {
    if (!topContainer) return;
    topContainer.innerHTML = createDishTop(recipe);
}

function renderBottom(recipe: Recipe): void {
    if (!bottomContainer) return;
    bottomContainer.innerHTML = createDishBottom(recipe);
}



async function initDishPage(): Promise<void> {
    if (!idParam || Number.isNaN(recipeId)) {
        window.location.href = 'index.html';
        return;
    }

    try {
        const recipe = await fetchRecipeById(recipeId);
        document.title = `${recipe.name} — Что приготовить?`;

        renderTitle(recipe);
        renderTop(recipe);
        renderBottom(recipe);

    } catch (error) {
        if (topContainer) {
            topContainer.innerHTML = '<p>Не удалось загрузить рецепты. Попробуйте обновить страницу.</p>';
        }
        console.error('Ошибка при загрузке блюда:', error);
    }
}

initDishPage();