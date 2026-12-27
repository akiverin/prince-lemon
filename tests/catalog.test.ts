import { expect, it } from 'vitest';

import { NAMES, RECIPES } from 'entities/Recipe/model/catalog';
import { RUSSIAN } from 'entities/Recipe/model/russian';
import {
  formatIngredient,
  formatShortIngredient,
  mergeIngredients,
} from 'entities/Recipe/model/shopping';
import { PRODUCT_IDS } from 'entities/Recipe/model/types';

it('для каждого продукта есть ровно одно улучшение и обычный рецепт', () => {
  expect(new Set(PRODUCT_IDS).size).toBe(PRODUCT_IDS.length);

  for (const id of PRODUCT_IDS) {
    expect(NAMES[id]).toBeTruthy();
    expect(RECIPES.filter((recipe) => recipe.upgrade === id)).toHaveLength(1);
    expect(
      RECIPES.some(
        (recipe) =>
          !recipe.upgrade && recipe.ingredients.some((item) => item.id === id),
      ),
    ).toBe(true);
  }
});

it('порядок выбора карт не влияет на однозначность рецепта', () => {
  const combinations = RECIPES.map(({ ingredients, upgrade }) => {
    const ids = ingredients.map(({ id }) => id);

    expect([2, 3]).toContain(ids.length);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ingredients.every(({ amount }) => amount > 0)).toBe(true);

    if (upgrade) {
      expect(ids).toContain(upgrade);
    }

    return ids.sort().join('+');
  });

  expect(new Set(combinations).size).toBe(RECIPES.length);
  expect(new Set(RECIPES.map(({ id }) => id)).size).toBe(RECIPES.length);
});

it('в меню из боула, салата и крема две половинки дают один продукт', () => {
  const menu = RECIPES.filter(({ id }) =>
    ['bowl', 'bigSalad', 'cream'].includes(id),
  );
  const list = mergeIngredients(menu);

  expect(list.map(formatIngredient)).toEqual([
    '150 г готового риса',
    '80 г готового нута',
    '1 огурец',
    '1 томат',
    '1 лимон',
    '100 г густого йогурта',
  ]);
  expect(menu[1].ingredients.map(formatShortIngredient)).toEqual([
    '½ огурца',
    '1 томат',
    '½ лимона',
  ]);
  expect(mergeIngredients(menu)).toEqual(list);
});

it('количество сохраняет половинки, граммы и правильное склонение', () => {
  expect(formatIngredient({ id: 'lemon', amount: 1.5 })).toBe('1½ лимона');
  expect(formatIngredient({ id: 'egg', amount: 2 })).toBe('2 яйца');
  expect(formatIngredient({ id: 'egg', amount: 5 })).toBe('5 яиц');
  expect(formatIngredient({ id: 'yog', amount: 150 })).toBe(
    '150 г густого йогурта',
  );
  expect(formatShortIngredient({ id: 'yog', amount: 150 })).toBe(
    '150 г йогурта',
  );
});

it('русская кухня добавляет 18 обычных блюд и 12 особых', () => {
  expect(RECIPES).toHaveLength(54);
  expect(RUSSIAN).toHaveLength(30);
  expect(RECIPES.slice(-30)).toEqual(RUSSIAN);
  expect(RUSSIAN.filter(({ upgrade }) => !upgrade)).toHaveLength(18);
  expect(RUSSIAN.filter(({ riddle }) => riddle).length).toBeGreaterThanOrEqual(
    5,
  );
  expect(RUSSIAN.find(({ id }) => id === 'syrniki')?.riddle).toBeTruthy();
  expect(RUSSIAN.find(({ id }) => id === 'blini')?.wish).toBe('Блины к столу!');
});

it('для блинов, сырников и шарлотки нужны три яйца и один общий запас муки', () => {
  const menu = RUSSIAN.filter(({ id }) =>
    ['blini', 'syrniki', 'charlotte'].includes(id),
  );

  expect(mergeIngredients(menu).map(formatIngredient)).toEqual([
    '150 г муки',
    '160 мл молока',
    '3 яйца',
    '180 г творога',
    '1 яблоко',
  ]);
});
