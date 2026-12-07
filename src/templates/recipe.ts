import type { Recipe } from '../types/recipeTypes';

export function createRecipeCard(recipe: Recipe): string {
    const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

    return `
    <li class="recipes__item">
      <article class="recipe-card">
        <img class="recipe-card__image" src="${recipe.image}" alt="${recipe.name}" />
        <div class="recipe-card__desc">
          <span class="recipe-card__nation">${recipe.cuisine}</span>
          <h2 class="recipe-card__name">${recipe.name}</h2>
          <p class="recipe-card__time">Общее время: ${totalTime} мин</p>
          <a class="recipe-card__button button button--primary" type="button" href="dish.html?id=${recipe.id}">Посмотреть рецепт</a>
        </div>
      </article>
    </li>
  `;
}