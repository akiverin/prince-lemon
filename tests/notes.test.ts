import { expect, it } from 'vitest';

import { RECIPES } from 'entities/Recipe/model/catalog';
import {
  directions,
  formatServings,
  recipeNote,
  servingAmount,
  shoppingNote,
} from 'entities/Recipe/model/notes';
import { recipeById } from 'entities/Recipe/model/rules';
import { mergeIngredients } from 'entities/Recipe/model/shopping';

it('экспорт масштабирует веса и объёмы, сохраняя время и температуру', () => {
  const charlotte = recipeById('charlotte');
  const { text } = recipeNote(charlotte, 3);

  expect(text).toContain('3 порции');
  expect(text).toContain('3 яблока');
  expect(text).toContain('120 г муки');
  expect(text).toContain('Взбей яйца с 90 г сахара');
  expect(text).toContain('180 °C около 25 минут');
  expect(directions(charlotte, 1)).toBe(charlotte.instructions);
  expect(directions(recipeById('syrniki'), 4)).toContain('Вмешай 120 г муки');
  expect(directions(recipeById('oladyi'), 3)).toContain('1½ ч. л.');
  expect(directions(recipeById('lemonade'), 2)).toContain('400 мл');
  expect(directions(recipeById('jelly'), 4)).toContain(
    '8 ч. л. крахмала в 120 мл',
  );
  expect(formatServings(6)).toBe('6 порций');
});

it('в меню попадают все рецепты и только неотмеченные покупки', () => {
  const recipes = ['blini', 'syrniki', 'charlotte'].map(recipeById);
  const missing = mergeIngredients(recipes)
    .filter((i) => i.id !== 'egg')
    .map((i) => servingAmount(i, 2));
  const input = { day: 1, servings: 2, missing };
  const list = shoppingNote({ ...input, recipes: [] });
  const menu = shoppingNote({ ...input, recipes });

  expect(list.text).toContain('☐ 300 г муки');
  expect(list.text).not.toContain('яйца');
  expect(list.text).not.toContain('Сырники');
  expect(menu.text).toContain('☐ 300 г муки');
  expect(menu.text).toContain('• 2 яйца');
  expect(menu.text).not.toContain('☐ 6 яиц');

  for (const r of recipes) {
    expect(menu.text).toContain(r.name);
  }
  expect(shoppingNote({ ...input, missing: [], recipes }).text).toContain(
    'Всё есть дома.',
  );
});

it('все рецепты выгружаются с составом и пронумерованными шагами', () => {
  for (const recipe of RECIPES) {
    for (const servings of [1, 2, 3, 4, 5, 6]) {
      const note = recipeNote(recipe, servings);

      expect(note.title).toBe(recipe.name);
      expect(note.text).toContain('Как готовить\n1.');
      expect(note.text).not.toMatch(/NaN|undefined/);
      for (const ingredient of recipe.ingredients) {
        expect(note.text).toContain(servingAmount(ingredient, servings));
      }
    }
  }
});

it('источники уникальны, доступны в заметках и не попадают в простой список покупок', () => {
  const pages = new Set<string>();

  for (const recipe of RECIPES) {
    const { url, publisher } = recipe.source;

    expect(new URL(url).protocol).toBe('https:');
    expect(recipeNote(recipe, 2).text).toContain(publisher);
    expect(recipeNote(recipe, 2).text).toContain(url);
    pages.add(url);
  }
  expect(pages.size).toBe(RECIPES.length);
  const input = { day: 1, servings: 3, missing: [] };
  const items = RECIPES.slice(0, 3);
  const { text } = shoppingNote({ ...input, recipes: items });

  expect(shoppingNote({ ...input, recipes: [] }).text).not.toContain(
    'https://',
  );
  for (const item of items) {
    expect(text).toContain(item.source.url);
  }
});
