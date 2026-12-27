import type { Ingredient, ProductId, Recipe } from './types';

type Unit = string | [one: string, few: string, many: string];

const UNITS: Record<ProductId, Unit> = {
  rice: 'г готового риса',
  peas: 'г готового нута',
  cuke: ['огурец', 'огурца', 'огурцов'],
  lemon: ['лимон', 'лимона', 'лимонов'],
  tom: ['томат', 'томата', 'томатов'],
  yog: 'г густого йогурта',
  pita: ['пита', 'питы', 'пит'],
  mint: ['веточка мяты', 'веточки мяты', 'веточек мяты'],
  egg: ['яйцо', 'яйца', 'яиц'],
  bread: ['ломтик хлеба', 'ломтика хлеба', 'ломтиков хлеба'],
  milk: 'мл молока',
  potato: ['картофелина', 'картофелины', 'картофелин'],
  flour: 'г муки',
  curd: 'г творога',
  apple: ['яблоко', 'яблока', 'яблок'],
  buckwheat: 'г гречки',
  beet: 'г свёклы',
  cabbage: 'г капусты',
  carrot: 'г моркови',
  mushroom: 'г шампиньонов',
  sour: 'г сметаны',
  fish: 'г рыбного филе',
  mince: 'г мясного фарша',
  berry: 'г ягод',
};

const SHORT_UNITS: Partial<Record<ProductId, string>> = {
  rice: 'г риса',
  peas: 'г нута',
  yog: 'г йогурта',
  fish: 'г рыбы',
  mince: 'г фарша',
  mushroom: 'г грибов',
};

const PLURALS = new Intl.PluralRules('ru');

const formatCount = (amount: number, unit: Unit): string => {
  if (typeof unit === 'string') {
    return `${amount} ${unit}`;
  }

  const [one, few, many] = unit;

  if (amount % 1 === 0.5) {
    return `${Math.floor(amount) || ''}½ ${few}`;
  }

  switch (PLURALS.select(amount)) {
    case 'one':
      return `${amount} ${one}`;
    case 'few':
      return `${amount} ${few}`;
    default:
      return `${amount} ${many}`;
  }
};

export const formatIngredient = ({ id, amount }: Ingredient): string =>
  formatCount(amount, UNITS[id]);

export const formatShortIngredient = ({ id, amount }: Ingredient): string =>
  formatCount(amount, SHORT_UNITS[id] ?? UNITS[id]);

export const mergeIngredients = (recipes: Recipe[]): Ingredient[] => {
  const totals = new Map<ProductId, number>();

  for (const { ingredients } of recipes) {
    for (const { id, amount } of ingredients) {
      totals.set(id, (totals.get(id) ?? 0) + amount);
    }
  }

  return Array.from(totals, ([id, amount]) => ({ id, amount }));
};
