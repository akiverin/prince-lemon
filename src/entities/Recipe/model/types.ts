export const PRODUCT_IDS = [
  'rice',
  'peas',
  'cuke',
  'lemon',
  'tom',
  'yog',
  'pita',
  'mint',
  'egg',
  'bread',
  'milk',
  'potato',
  'flour',
  'curd',
  'apple',
  'buckwheat',
  'beet',
  'cabbage',
  'carrot',
  'mushroom',
  'sour',
  'fish',
  'mince',
  'berry',
] as const;

export type ProductId = (typeof PRODUCT_IDS)[number];

export type Ingredient = {
  id: ProductId;
  amount: number;
};

export type Recipe = {
  id: string;
  name: string;
  category: string;
  wish: string;
  ingredients: Ingredient[];
  upgrade?: ProductId;
  extras: string[];
  instructions: string;
  source: { publisher: string; url: string };
  riddle?: string;
};

const WISHES = {
  Боул: 'Боул с нутом, шеф!',
  Гарнир: 'Гарнир, прошу!',
  Закуска: 'Начнём с закуски!',
  Соус: 'А где мой соус?',
  Салат: 'Мне бы салат!',
  Сэндвич: 'Сэндвич, шеф!',
  Напиток: 'Хочу освежиться!',
  Суп: 'Суп, пожалуйста!',
  Десерт: 'А на сладкое?',
  Завтрак: 'Завтрак в постель!',
  Блины: 'Блины к столу!',
  Выпечка: 'Что у нас из печи?',
  Горячее: 'Время горячего!',
  Каша: 'Каши бы, шеф!',
};

export type RecipeEntry = Omit<Recipe, 'category' | 'wish'> & {
  category: keyof typeof WISHES;
};

export const portion = (id: ProductId, amount: number): Ingredient => ({
  id,
  amount,
});

export const withWish = (entry: RecipeEntry): Recipe => ({
  ...entry,
  wish: WISHES[entry.category],
});

export const BUTTER = 'сливочное масло';

export const GASTRONOM = 'Гастрономъ';
export const FOOD = 'Food.ru';
