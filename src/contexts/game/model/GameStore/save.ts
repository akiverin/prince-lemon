import { z } from 'zod';

import { RECIPES } from 'entities/Recipe/model/catalog';
import {
  available,
  COURSES,
  isCoastal,
  recipeById,
  productPool,
  STARTERS,
  PACKS,
} from 'entities/Recipe/model/rules';
import { PRODUCT_IDS } from 'entities/Recipe/model/types';

import { CLUES } from './clues';

export const SAVE_KEY = 'prince-lemon.game.v1';
const LEGACY_KEY = 'half-a-lemon.game.v1';

export const LOCATIONS = {
  coast: 'Лимонный берег',
  garden: 'Дача в саду',
  roof: 'Крыши на закате',
};
const product = z.enum(PRODUCT_IDS);
const unique = <T>(items: T[]): boolean => items.length === new Set(items).size;
const cards = z.array(product).refine(unique);
const recipe = z
  .string()
  .refine((id) => RECIPES.some((item) => item.id === id));
const points = z.int().nonnegative();
const schema = z
  .object({
    pack: z.enum(['russian', 'coast']),
    day: z.int().positive(),
    balance: points,
    best: points.max(300),
    perfect: z.boolean(),
    location: z.enum(['coast', 'garden', 'roof']),
    phase: z.enum(['pack', 'kitchen', 'reward', 'menu']),
    opened: cards,
    owned: cards,
    levels: cards,
    selected: cards,
    rewardId: product.nullable().default(null),
    giftPending: z.boolean().optional(),
    discovered: z.array(recipe).refine(unique),
    covers: z.array(recipe).refine(unique),
    menu: z
      .array(
        z.object({
          id: recipe,
          matched: z.boolean(),
          bonus: z.enum(['new', 'skill', 'none']),
          score: points.min(60).max(100),
        }),
      )
      .max(COURSES),
    home: cards,
    basics: z.array(z.string()),
    coastUnlocked: z.boolean().optional(),
    hintRecipeId: recipe.nullable().default(null),
    music: z.boolean().default(true),
    sound: z.boolean(),
    motion: z.boolean(),
  })
  .transform((saved) => {
    // Old players keep the second kitchen only if they had actually started using it.
    const coastUnlocked =
      saved.coastUnlocked ??
      (saved.day > 1 || (saved.pack === 'coast' && saved.phase !== 'pack'));

    if (saved.phase === 'pack' && saved.pack === 'coast') {
      saved.pack = 'russian';
      saved.opened = [];
    }
    if (!coastUnlocked && saved.location === 'coast') {
      saved.location = 'garden';
    }

    return {
      ...saved,
      coastUnlocked,
      // Earlier saves always offered a card on the reward screen.
      giftPending: saved.phase === 'reward' && (saved.giftPending ?? true),
      hint: saved.hintRecipeId ? CLUES[saved.hintRecipeId] : '',
    };
  });

export type GameData = z.infer<typeof schema>;
export type LocationId = GameData['location'];
export type Course = GameData['menu'][number];

export const initialGame = (): GameData => ({
  pack: 'russian',
  day: 1,
  balance: 0,
  best: 0,
  perfect: false,
  location: 'garden',
  phase: 'pack',
  owned: [],
  levels: [],
  opened: [],
  menu: [],
  selected: [],
  rewardId: null,
  giftPending: false,
  discovered: [],
  covers: [],
  home: [],
  basics: [],
  coastUnlocked: false,
  hintRecipeId: null,
  hint: '',
  music: true,
  sound: true,
  motion: true,
});

const validCollection = (data: GameData): boolean => {
  if (data.hintRecipeId && data.phase !== 'kitchen') {
    return false;
  }
  if (data.coastUnlocked) {
    return (
      data.day > 1 ||
      data.phase === 'menu' ||
      (data.pack === 'coast' && data.phase !== 'pack')
    );
  }
  const recorded = [
    ...data.discovered,
    ...data.covers,
    ...data.menu.map((c) => c.id),
  ];

  return (
    data.pack === 'russian' &&
    recorded.every((id) => !isCoastal(recipeById(id)))
  );
};

const isPlayable = (data: GameData): boolean => {
  const { phase, menu, opened, owned, selected, levels, day, coastUnlocked } =
    data;
  const pool = productPool(day, data.pack, coastUnlocked);

  if (
    !validCollection(data) ||
    !opened.every((id) => PACKS[data.pack].cards.includes(id)) ||
    !owned.every((id) => pool.includes(id))
  ) {
    return false;
  }
  if (
    !unique(menu.map((r) => r.id)) ||
    selected.length > 3 ||
    ![...selected, ...levels].every((id) => owned.includes(id))
  ) {
    return false;
  }
  if (phase === 'pack') {
    return day === 1 && !menu.length && !owned.length;
  }
  const starters =
    coastUnlocked && (day > 1 || data.pack === 'russian')
      ? STARTERS
      : PACKS[data.pack].cards;

  if (
    !starters.every((id) => owned.includes(id)) ||
    (phase === 'reward' && !menu.length)
  ) {
    return false;
  }
  if (phase === 'menu') {
    return menu.length === COURSES;
  }
  const dishes = RECIPES.filter(
    (item) =>
      available(item, owned, levels) && !menu.some((r) => r.id === item.id),
  );

  if (phase === 'kitchen') {
    const validHint =
      data.hintRecipeId === null ||
      dishes.some((dish) => dish.id === data.hintRecipeId);

    return menu.length < COURSES && dishes.length > 0 && validHint;
  }

  return (
    menu.length === COURSES ||
    dishes.length > 0 ||
    (data.giftPending &&
      pool.some((card) =>
        RECIPES.some(
          (item) =>
            available(item, [...owned, card], levels) &&
            !menu.some((r) => r.id === item.id),
        ),
      ))
  );
};

export const readGame = (storage: Pick<Storage, 'getItem'>): GameData => {
  const raw = storage.getItem(SAVE_KEY) ?? storage.getItem(LEGACY_KEY);

  if (!raw) {
    return initialGame();
  }
  const data = schema.parse(JSON.parse(raw));

  if (!isPlayable(data)) {
    throw new Error('Невозможно продолжить смену');
  }

  return data;
};
