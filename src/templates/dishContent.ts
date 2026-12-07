import type { Recipe } from '../types/recipeTypes';

export function createDishTop(recipe: Recipe): string {
    const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

    return `
    <img class="dish__image" src="${recipe.image}" alt="${recipe.name}">
    <aside class="about-dish">
      <h2 class="about-dish__title">О рецепте</h2>
      <dl class="about-dish__list">
        <div class="about-dish__row">
          <dt class="about-dish__term">Кухня</dt>
          <dd class="about-dish__value">${recipe.cuisine}</dd>
        </div>
        <div class="about-dish__row">
          <dt class="about-dish__term">Подготовка</dt>
          <dd class="about-dish__value">${recipe.prepTimeMinutes} мин</dd>
        </div>
        <div class="about-dish__row">
          <dt class="about-dish__term">Приготовление</dt>
          <dd class="about-dish__value">${recipe.cookTimeMinutes} мин</dd>
        </div>
        <div class="about-dish__row">
          <dt class="about-dish__term">Общее время</dt>
          <dd class="about-dish__value">${totalTime} мин</dd>
        </div>
        <div class="about-dish__row">
          <dt class="about-dish__term">Порции</dt>
          <dd class="about-dish__value">${recipe.servings}</dd>
        </div>
      </dl>
    </aside>
  `;
}

export function createDishBottom(recipe: Recipe): string {
    const ingredientsHtml = recipe.ingredients
        .map((item) => `<li class="ingredients__item">${item}</li>`)
        .join('');

    const instructionsHtml = recipe.instructions
        .map((step) => `<li class="steps__item">${step}</li>`)
        .join('');

    return `
        <section class="ingredients">
        <h2 class="ingredients__title">Ингредиенты</h2>
        <ul class="ingredients__list">
            ${ingredientsHtml}
        </ul>
        </section>

        <section class="steps">
        <h2 class="steps__title">Приготовление</h2>
        <ol class="steps__list">
            ${instructionsHtml}
        </ol>
        </section>
    `;
}