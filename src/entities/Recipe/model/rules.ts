import { RECIPES } from './catalog';
import { PRODUCT_IDS, type ProductId, type Recipe } from './types';

export const PACKS = {
  russian: {
    name: 'Русская кухня',
    cards: ['flour', 'milk', 'egg'] as ProductId[],
    dish: 'blini',
    title: 'блины',
    scene: 'garden',
  },
  coast: {
    name: 'У моря',
    cards: ['rice', 'peas', 'cuke'] as ProductId[],
    dish: 'bowl',
    title: 'боул с нутом',
    scene: 'coast',
  },
} as const;
export type PackId = keyof typeof PACKS;
export const STARTERS: ProductId[] = [
  ...PACKS.russian.cards,
  ...PACKS.coast.cards,
];
export const COURSES = 3;
export const COST = { card: 150, upgrade: 100 };
export const giftCourses = (day: number): number[] =>
  day === 1 ? [1, 2] : [COURSES];
export const HINT_COST = 10;
export const BASE = 60;
export const BONUS = 20;
const COAST_PRODUCTS: readonly ProductId[] = [
  'rice',
  'peas',
  'cuke',
  'lemon',
  'tom',
  'yog',
  'pita',
  'mint',
];
const HOME_PRODUCTS = PRODUCT_IDS.filter((id) => !COAST_PRODUCTS.includes(id));

export const isCoastal = (recipe: Recipe): boolean =>
  recipe.ingredients.some(({ id }) => COAST_PRODUCTS.includes(id));

export const productPool = (
  day: number,
  pack: PackId,
  coastUnlocked = false,
): readonly ProductId[] => {
  if (!coastUnlocked) {
    return HOME_PRODUCTS;
  }

  // Continue a seaside first shift from a save made before the progression change.
  return day === 1 && pack === 'coast' ? COAST_PRODUCTS : PRODUCT_IDS;
};

export const recipeById = (id: string): Recipe => {
  const recipe = RECIPES.find((item) => item.id === id);

  if (!recipe) {
    throw new Error('Неизвестный рецепт');
  }

  return recipe;
};
export const includesCard = (recipe: Recipe, id: ProductId): boolean =>
  recipe.ingredients.some((item) => item.id === id);
export const available = (
  recipe: Recipe,
  cards: readonly ProductId[],
  levels: ProductId[],
): boolean =>
  (!recipe.upgrade || levels.includes(recipe.upgrade)) &&
  recipe.ingredients.every(({ id }) => cards.includes(id));
export const matches = (recipe: Recipe, selected: ProductId[]): boolean =>
  selected.length === recipe.ingredients.length &&
  selected.every((id) => includesCard(recipe, id));

export const selectGuest = (
  recipes: Recipe[],
  day: number,
  served: number,
  pack: PackId,
): Recipe | undefined => {
  if (day === 1) {
    const favorites =
      pack === 'russian'
        ? ['blini', 'syrniki', 'charlotte']
        : ['bowl', 'bigSalad', 'cream'];

    return (
      recipes.find((r) => r.id === favorites[served]) ??
      recipes.find((r) => !!r.upgrade) ??
      recipes.find((r) => r.id === 'nutSalad') ??
      recipes.find((r) => r.id === 'charlotte') ??
      recipes[0]
    );
  }
  if (served === 0) {
    const clues = recipes
      .filter((r) => r.riddle)
      .sort(
        (a, b) => Number(a.id !== 'tzatziki') - Number(b.id !== 'tzatziki'),
      );

    if (clues.length) {
      return clues[(day - 2) % clues.length];
    }
  }

  return recipes[(day + served) % recipes.length];
};

export type Offer = {
  id: ProductId;
  kind: keyof typeof COST;
  recipes: Recipe[];
  missing: ProductId[];
  price: number;
};

export const makeOffer = (
  id: ProductId,
  cards: ProductId[],
  levels: ProductId[],
  served: string[],
  recipes: Recipe[],
): Offer | undefined => {
  const upgrade = cards.includes(id);
  const possible = recipes.filter((r) =>
    upgrade ? r.upgrade === id : includesCard(r, id) && !r.upgrade,
  );

  if (!possible.length) {
    return undefined;
  }
  const newCards = cards.concat(id);
  const unlocked = possible.filter(
    (r) =>
      available(r, newCards, upgrade ? [...levels, id] : levels) &&
      !served.includes(r.id),
  );
  const effort = (recipe: Recipe): number =>
    recipe.ingredients.filter(({ id }) => !newCards.includes(id)).length;
  const next = possible.slice().sort((a, b) => effort(a) - effort(b))[0];
  const missing = next.ingredients
    .map((i) => i.id)
    .filter((key) => !newCards.includes(key));

  return {
    id,
    kind: upgrade ? 'upgrade' : 'card',
    price: upgrade ? COST.upgrade : COST.card,
    recipes: unlocked.length ? unlocked : [next],
    missing: unlocked.length ? [] : missing,
  };
};

export const pickRewards = (
  offers: Offer[],
  count: number,
  canContinue: boolean,
  day: number,
  pack: PackId,
): Offer[] => {
  const order: ProductId[] =
    day > 1 || pack === 'russian'
      ? [
          'curd',
          'apple',
          'buckwheat',
          'mince',
          'potato',
          'mushroom',
          'berry',
          'carrot',
          'cabbage',
          'beet',
          'fish',
          'sour',
          'bread',
          'lemon',
          'yog',
          'tom',
          'mint',
          'pita',
        ]
      : ['lemon', 'yog', 'tom', 'pita', 'mint'];

  if (day === 1 && pack === 'coast' && count === 2) {
    order.splice(3, 2, 'mint', 'pita');
  }

  // A lone locked recipe must never be the player's only route into the next turn.
  return offers
    .filter(
      (item) => item.kind === 'card' && (canContinue || !item.missing.length),
    )
    .sort(
      (a, b) =>
        Number(!!a.missing.length) - Number(!!b.missing.length) ||
        order.indexOf(a.id) - order.indexOf(b.id),
    )
    .slice(0, 2);
};
