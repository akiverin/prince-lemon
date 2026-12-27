import { formatIngredient } from './shopping';
import type { Ingredient, Recipe } from './types';

export type Note = {
  title: string;
  text: string;
};

const SOURCE = 'Принц Лимон';

export const formatServings = (quantity: number): string =>
  quantity +
  (quantity === 1 ? ' порция' : quantity < 5 ? ' порции' : ' порций');

export const servingAmount = (
  { id, amount }: Ingredient,
  servings: number,
): string => formatIngredient({ id, amount: amount * servings });

// The catalogue lists per-serving weights and volumes. Keep temperatures and cooking times unchanged.
export const directions = (recipe: Recipe, servings: number): string => {
  if (servings === 1) {
    return recipe.instructions;
  }

  return recipe.instructions
    .replace(/(½|\d+)(?= (?:мл|г|ч\. л\.|ст\. л\.) )/gu, (unit) => {
      const amount = (unit === '½' ? 0.5 : Number(unit)) * servings;

      return amount % 1 ? Math.floor(amount) + '½' : String(amount);
    })
    .replace(/яйцо(м?)(?![а-яё])/gu, (_, ending: string) =>
      ending ? 'яйцами' : 'яйца',
    );
};

export const recipeSteps = (recipe: Recipe, servings: number): string[] =>
  directions(recipe, servings).split(/(?<=\.) (?=[А-ЯЁ])/u);

const recipeBody = (recipe: Recipe, servings: number): string => {
  const steps = recipeSteps(recipe, servings);

  return [
    'Ингредиенты',
    ...recipe.ingredients.map((i) => '• ' + servingAmount(i, servings)),
    ...(recipe.extras.length ? ['• ' + recipe.extras.join(', ')] : []),
    '',
    'Как готовить',
    ...steps.map((step, index) => index + 1 + '. ' + step),
    '',
    'Другой вариант · ' + recipe.source.publisher,
    recipe.source.url,
  ].join('\n');
};

export const recipeNote = (recipe: Recipe, servings: number): Note => ({
  title: recipe.name,
  text: [
    recipe.name,
    SOURCE + ' · ' + formatServings(servings),
    '',
    recipeBody(recipe, servings),
  ].join('\n'),
});

type ShoppingNote = {
  day: number;
  servings: number;
  missing: string[];
  recipes: Recipe[];
};

export const shoppingNote = ({
  day,
  servings,
  missing,
  recipes,
}: ShoppingNote): Note => {
  const title = recipes.length ? 'Меню смены ' + day : 'Список покупок';
  const portions = formatServings(servings) + ' каждого блюда';
  const list = missing.length
    ? missing.map((item) => '☐ ' + item)
    : ['Всё есть дома.'];

  return {
    title,
    text: [
      title,
      SOURCE + ' · ' + portions,
      '',
      ...(recipes.length && missing.length ? ['Купить'] : []),
      ...list,
      ...recipes.flatMap((recipe) => [
        '',
        '— ' + recipe.name + ' —',
        '',
        recipeBody(recipe, servings),
      ]),
    ].join('\n'),
  };
};
