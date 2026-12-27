import { RUSSIAN } from './russian';
import {
  BUTTER,
  portion,
  withWish,
  type RecipeEntry,
  type ProductId,
  type Recipe,
} from './types';

export const NAMES: Record<ProductId, string> = {
  rice: 'Рис',
  peas: 'Нут',
  cuke: 'Огурец',
  lemon: 'Лимон',
  tom: 'Томат',
  yog: 'Йогурт',
  pita: 'Пита',
  mint: 'Мята',
  egg: 'Яйцо',
  bread: 'Хлеб',
  milk: 'Молоко',
  potato: 'Картофель',
  flour: 'Мука',
  curd: 'Творог',
  apple: 'Яблоко',
  buckwheat: 'Гречка',
  beet: 'Свёкла',
  cabbage: 'Капуста',
  carrot: 'Морковь',
  mushroom: 'Грибы',
  sour: 'Сметана',
  fish: 'Рыба',
  mince: 'Фарш',
  berry: 'Ягоды',
};

const CATALOG: RecipeEntry[] = [
  {
    id: 'bowl',
    name: 'Боул с нутом',
    category: 'Боул',
    ingredients: [
      portion('rice', 150),
      portion('peas', 80),
      portion('cuke', 0.5),
    ],
    extras: ['масло', 'соль'],
    instructions:
      'Разложи по миске тёплый рис, нут и тонкие ломтики огурца. Полей маслом и посоли.',
    riddle:
      'Всё в одной миске, но у каждого свой уголок. Ложка за ложкой собираю обед.',
  },
  {
    id: 'lemonRice',
    name: 'Лимонный рис',
    category: 'Гарнир',
    ingredients: [portion('rice', 150), portion('lemon', 0.5)],
    extras: ['масло', 'соль'],
    instructions:
      'Сними жёлтую цедру мелкой тёркой и прогрей в масле. Добавь рис и перемешай. Посоли и сбрызни лимонным соком.',
    riddle:
      'Обычно я скромный сосед главного блюда. Сегодня от меня пахнет летом.',
  },
  {
    id: 'sunnyPeas',
    name: 'Нут с лимоном',
    category: 'Закуска',
    ingredients: [portion('peas', 150), portion('lemon', 0.5)],
    extras: ['масло', 'соль', 'паприка'],
    instructions:
      'Обсуши нут и обжарь в масле до золотистой корочки. Добавь паприку, соль, тёртую цедру и немного лимонного сока.',
  },
  {
    id: 'tzatziki',
    name: 'Дзадзики',
    category: 'Соус',
    ingredients: [portion('cuke', 0.5), portion('yog', 100)],
    extras: ['чеснок', 'соль', 'укроп'],
    instructions:
      'Натри огурец и отожми сок. Смешай с йогуртом, рубленым укропом и тёртым чесноком. Посоли.',
    riddle: 'В жару меня подают холодным. В меня так и тянет макнуть лепёшку.',
  },
  {
    id: 'bigSalad',
    name: 'Салат с лимоном',
    category: 'Салат',
    ingredients: [
      portion('cuke', 0.5),
      portion('tom', 1),
      portion('lemon', 0.5),
    ],
    extras: ['масло', 'соль', 'зелень'],
    instructions:
      'Нарежь огурец полукружьями, томат дольками. Взбей масло с лимонным соком и солью. Заправь салат и посыпь зеленью.',
  },
  {
    id: 'nutSalad',
    name: 'Салат с нутом',
    category: 'Салат',
    ingredients: [
      portion('tom', 1),
      portion('peas', 100),
      portion('cuke', 0.5),
    ],
    extras: ['масло', 'соль', 'зелень'],
    instructions:
      'Нарежь томат и огурец кубиками. Добавь нут и рубленую зелень. Заправь маслом и посоли.',
    riddle: 'Я хрущу, как лёгкий перекус, а насыщаю, как целый обед.',
  },
  {
    id: 'pitaPocket',
    name: 'Пита с нутом',
    category: 'Сэндвич',
    ingredients: [portion('pita', 1), portion('peas', 100), portion('yog', 50)],
    extras: ['соль', 'зелень'],
    instructions:
      'Разомни половину нута. Смешай с остальным нутом, йогуртом, солью и зеленью. Прогрей питу, надрежь край и наполни кармашек.',
  },
  {
    id: 'lemonade',
    name: 'Мятный лимонад',
    category: 'Напиток',
    ingredients: [portion('mint', 1), portion('lemon', 0.5)],
    extras: ['вода', 'мёд'],
    instructions:
      'Слегка разомни мяту. Вмешай лимонный сок и 1 ч. л. мёда. Долей 200 мл прохладной воды.',
    riddle:
      'На запотевшем стакане я рисую дорожки. Принц просит подать меня со льдом.',
  },
  {
    id: 'tomatoRice',
    name: 'Томатный рис',
    category: 'Гарнир',
    upgrade: 'rice',
    ingredients: [portion('rice', 150), portion('tom', 1)],
    extras: ['масло', 'соль', 'чеснок'],
    instructions:
      'Натри мякоть томата и потуши с маслом и чесноком до загустения. Добавь рис, посоли и прогрей.',
  },
  {
    id: 'hummus',
    name: 'Нутовый дип',
    category: 'Соус',
    upgrade: 'peas',
    ingredients: [
      portion('peas', 100),
      portion('lemon', 0.5),
      portion('yog', 50),
    ],
    extras: ['масло', 'соль'],
    instructions:
      'Взбей нут с йогуртом и 1 ст. л. масла в блендере. Посоли, добавь лимонный сок по вкусу и взбей до гладкости.',
  },
  {
    id: 'quickSalad',
    name: 'Быстрый салат',
    category: 'Салат',
    upgrade: 'cuke',
    ingredients: [portion('cuke', 1), portion('tom', 1)],
    extras: ['масло', 'соль', 'перец'],
    instructions:
      'Овощечисткой нарежь огурец лентами. Смешай с дольками томата, заправь маслом, посоли и поперчи.',
  },
  {
    id: 'coldSoup',
    name: 'Холодный суп',
    category: 'Суп',
    upgrade: 'tom',
    ingredients: [portion('tom', 1), portion('cuke', 0.5), portion('yog', 100)],
    extras: ['соль', 'перец'],
    instructions:
      'Отложи ломтики огурца для подачи. Взбей остальные овощи с йогуртом, солью и перцем. Охлади и укрась огурцом.',
  },
  {
    id: 'cream',
    name: 'Лимонный крем',
    category: 'Десерт',
    upgrade: 'lemon',
    ingredients: [portion('lemon', 0.5), portion('yog', 100)],
    extras: ['мёд'],
    instructions:
      'Сними жёлтую цедру мелкой тёркой. Взбей её с йогуртом и 1 ч. л. мёда. Добавь немного лимонного сока и охлади.',
  },
  {
    id: 'tarator',
    name: 'Таратор с мятой',
    category: 'Суп',
    upgrade: 'yog',
    ingredients: [portion('yog', 150), portion('cuke', 1), portion('mint', 1)],
    extras: ['вода', 'соль', 'чеснок'],
    instructions:
      'Влей в йогурт 100 мл холодной воды. Добавь кубики огурца, тёртый чеснок и рубленую мяту. Посоли и перемешай.',
  },
  {
    id: 'crispyPita',
    name: 'Хрустящая пита',
    category: 'Сэндвич',
    upgrade: 'pita',
    ingredients: [portion('pita', 1), portion('tom', 1), portion('peas', 80)],
    extras: ['масло', 'соль'],
    instructions:
      'Обжарь нут с кубиками томата и солью до выпаривания сока. Начини питу, смажь маслом и подрумянь с обеих сторон.',
  },
  {
    id: 'lassi',
    name: 'Мятный ласси',
    category: 'Напиток',
    upgrade: 'mint',
    ingredients: [
      portion('mint', 1),
      portion('yog', 150),
      portion('lemon', 0.5),
    ],
    extras: ['вода', 'мёд'],
    instructions:
      'Взбей йогурт с мятой, 1 ч. л. мёда и 80 мл холодной воды. Добавь лимонный сок по вкусу и взбей до пенки.',
  },
  {
    id: 'omelet',
    name: 'Омлет',
    category: 'Завтрак',
    ingredients: [portion('egg', 2), portion('milk', 40)],
    extras: ['масло', 'соль'],
    instructions:
      'Размешай яйца с молоком и солью. Вылей на смазанную маслом сковороду. Готовь под крышкой на слабом огне, пока середина не схватится.',
    riddle:
      'Под крышкой я становлюсь пышным облаком. К завтраку поспеши, пока не осел.',
  },
  {
    id: 'tomatoToast',
    name: 'Бутерброд с томатом',
    category: 'Сэндвич',
    ingredients: [portion('bread', 2), portion('tom', 1)],
    extras: ['масло', 'соль', 'чеснок'],
    instructions:
      'Подрумянь хлеб на сухой сковороде и натри чесноком. Выложи кружки томата, сбрызни маслом и посоли.',
  },
  {
    id: 'porridge',
    name: 'Рисовая каша',
    category: 'Завтрак',
    ingredients: [portion('milk', 180), portion('rice', 100)],
    extras: ['соль', 'сахар', BUTTER],
    instructions:
      'Залей рис молоком, добавь соль и сахар. Доведи до кипения и вари на слабом огне, помешивая, до загустения. Заправь маслом.',
  },
  {
    id: 'homeSalad',
    name: 'Картофельный салат',
    category: 'Салат',
    ingredients: [portion('potato', 2), portion('cuke', 0.5)],
    extras: ['масло', 'соль', 'укроп'],
    instructions:
      'Отвари картофель в мундире, остуди и очисти. Нарежь картофель и огурец кубиками. Добавь масло, соль и укроп.',
  },
  {
    id: 'friedEgg',
    name: 'Яичница с томатом',
    category: 'Завтрак',
    upgrade: 'egg',
    ingredients: [portion('egg', 2), portion('tom', 1)],
    extras: ['масло', 'соль'],
    instructions:
      'Обжарь дольки томата в масле. Раздвинь их, вбей яйца и посоли. Готовь под крышкой до загустения белков и желтков.',
  },
  {
    id: 'frenchToast',
    name: 'Гренки',
    category: 'Завтрак',
    upgrade: 'bread',
    ingredients: [portion('bread', 2), portion('egg', 1), portion('milk', 50)],
    extras: [BUTTER, 'сахар'],
    instructions:
      'Взбей яйцо с молоком и сахаром. Обмакни хлеб с обеих сторон. Обжарь в масле до румяной корочки и доведи под крышкой до готовности.',
  },
  {
    id: 'shake',
    name: 'Мятное молоко',
    category: 'Напиток',
    upgrade: 'milk',
    ingredients: [portion('milk', 200), portion('mint', 2)],
    extras: ['мёд'],
    instructions:
      'Разотри мяту и залей горячим молоком. Накрой на пять минут, процеди и добавь 1 ч. л. мёда.',
  },
  {
    id: 'mash',
    name: 'Пюре',
    category: 'Гарнир',
    upgrade: 'potato',
    ingredients: [portion('potato', 2), portion('milk', 60)],
    extras: ['соль', BUTTER],
    instructions:
      'Отвари очищенный картофель в подсоленной воде до мягкости. Слей воду и разомни картофель с горячим молоком и маслом.',
  },
];

export const RECIPES: Recipe[] = [...CATALOG.map(withWish), ...RUSSIAN];
