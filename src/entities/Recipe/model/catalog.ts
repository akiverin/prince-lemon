import { RUSSIAN } from './russian';
import {
  BUTTER,
  GASTRONOM,
  FOOD,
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
    source: {
      publisher: 'Success Rice',
      url: 'https://successrice.com/recipes/middle-eastern-rice-and-smashed-chickpea-bowl/',
    },
    instructions:
      'Промой готовый нут, дай воде стечь и слегка разомни часть зёрен вилкой. Тонко нарежь огурец. Выложи в миску тёплый рис, рядом положи нут и веер из огурца, заправь маслом и посоли.',
    riddle:
      'Всё в одной миске, но у каждого свой уголок. Ложка за ложкой собираю обед.',
  },
  {
    id: 'lemonRice',
    name: 'Лимонный рис',
    category: 'Гарнир',
    ingredients: [portion('rice', 150), portion('lemon', 0.5)],
    extras: ['масло', 'соль'],
    source: {
      publisher: 'A Well-Seasoned Kitchen',
      url: 'https://www.seasonedkitchen.com/lemon-rice',
    },
    instructions:
      'Вымой лимон и сними только жёлтый слой цедры, не затрагивая белую горькую часть. Прогрей цедру в масле на слабом огне до появления аромата. Вмешай готовый рис, прогрей, посоли и добавь сок по вкусу уже без нагрева.',
    riddle:
      'Обычно я скромный сосед главного блюда. Сегодня от меня пахнет летом.',
  },
  {
    id: 'sunnyPeas',
    name: 'Нут с лимоном',
    category: 'Закуска',
    ingredients: [portion('peas', 150), portion('lemon', 0.5)],
    extras: ['масло', 'соль', 'паприка'],
    source: {
      publisher: 'Bon Appétit',
      url: 'https://www.bonappetit.com/recipe/fried-chickpeas',
    },
    instructions:
      'Тщательно обсуши готовый нут на полотенце, чтобы масло не брызгало. Выложи на сковороду в один слой и обжарь до золотистой корочки, встряхивая. Сними с огня и сразу перемешай с паприкой, солью, лимонной цедрой и парой капель сока.',
  },
  {
    id: 'tzatziki',
    name: 'Дзадзики',
    category: 'Соус',
    ingredients: [portion('cuke', 0.5), portion('yog', 100)],
    extras: ['чеснок', 'соль', 'укроп'],
    source: {
      publisher: 'Cookie and Kate',
      url: 'https://cookieandkate.com/how-to-make-tzatziki/',
    },
    instructions:
      'Крупно натри огурец и хорошо отожми через чистое полотенце. Вмешай стружку в густой йогурт с укропом, измельчённым чесноком и солью. Охлади 15 минут, чтобы вкус чеснока стал мягче.',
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
    source: {
      publisher: 'Zaatar & Zaytoun',
      url: 'https://zaatarandzaytoun.com/salad/',
    },
    instructions:
      'Нарежь огурец полукружьями, томат дольками, поруби зелень. Взбей 1 ст. л. масла с 1 ч. л. лимонного сока и щепоткой соли. Перемешай салат с заправкой непосредственно перед подачей.',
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
    source: {
      publisher: 'Minimalist Baker',
      url: 'https://minimalistbaker.com/mediterranean-inspired-cucumber-chickpea-salad/',
    },
    instructions:
      'Промой и обсуши готовый нут. Нарежь томат и огурец кубиками размером с горошину нута. Перемешай с рубленой зеленью, маслом и солью, дай постоять 5 минут.',
    riddle: 'Я хрущу, как лёгкий перекус, а насыщаю, как целый обед.',
  },
  {
    id: 'pitaPocket',
    name: 'Пита с нутом',
    category: 'Сэндвич',
    ingredients: [portion('pita', 1), portion('peas', 100), portion('yog', 50)],
    extras: ['соль', 'зелень'],
    source: {
      publisher: 'Hungry Girl',
      url: 'https://www.hungry-girl.com/recipe-makeovers/greek-chickpea-salad-pitas',
    },
    instructions:
      'Разомни вилкой половину готового нута, оставив вторую половину целой. Вмешай йогурт, соль, зелень и оставшийся нут. Прогрей питу на сухой сковороде, разрежь пополам и наполни кармашки.',
  },
  {
    id: 'lemonade',
    name: 'Мятный лимонад',
    category: 'Напиток',
    ingredients: [portion('mint', 1), portion('lemon', 0.5)],
    extras: ['вода', 'мёд'],
    source: {
      publisher: 'The Mediterranean Dish',
      url: 'https://www.themediterraneandish.com/mint-lemonade-recipe/',
    },
    instructions:
      'Сними мяту со стеблей, разотри листья с 1 ч. л. мёда. Добавь сок лимона без косточек и 200 мл прохладной воды. Перемешай до растворения мёда и процеди в холодный стакан.',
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
    source: {
      publisher: 'Lord Byron’s Kitchen',
      url: 'https://www.lordbyronskitchen.com/tomato-garlic-fried-rice/',
    },
    instructions:
      'Разрежь томат пополам и натри мякоть, оставив кожицу в руке. На масле прогрей измельчённый чеснок, добавь мякоть и выпари лишний сок. Вмешай готовый рис и прогрей, разбивая комки лопаткой, затем посоли.',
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
    source: {
      publisher: 'Martha Stewart',
      url: 'https://www.marthastewart.com/1132339/hummus-without-tahini',
    },
    instructions:
      'Промой готовый нут и взбей с йогуртом и 1 ст. л. масла. Добавь соль и немного лимонного сока, соскреби массу со стенок и взбей снова до гладкости. Переложи в миску и сделай ложкой спиральную бороздку.',
  },
  {
    id: 'quickSalad',
    name: 'Быстрый салат',
    category: 'Салат',
    upgrade: 'cuke',
    ingredients: [portion('cuke', 1), portion('tom', 1)],
    extras: ['масло', 'соль', 'перец'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/63447/salat-s-pomidorami-i-ogurtsami-i-s-lukom',
    },
    instructions:
      'Овощечисткой нарежь огурец длинными лентами, томат нарежь дольками. Сложи овощи в миску, добавь масло и свежемолотый перец. Посоли и осторожно перемешай перед подачей, чтобы ленты остались хрустящими.',
  },
  {
    id: 'coldSoup',
    name: 'Холодный суп',
    category: 'Суп',
    upgrade: 'tom',
    ingredients: [portion('tom', 1), portion('cuke', 0.5), portion('yog', 100)],
    extras: ['соль', 'перец'],
    source: {
      publisher: 'Food Network',
      url: 'https://www.foodnetwork.com/recipes/cold-tomato-and-yogurt-soup-recipe-1917408',
    },
    instructions:
      'Отложи несколько кружков огурца для подачи, остальное нарежь вместе со спелым томатом. Взбей овощи с йогуртом в блендере до гладкости, посоли и поперчи. Охлади 20 минут, перемешай и укрась огурцом.',
  },
  {
    id: 'cream',
    name: 'Лимонный крем',
    category: 'Десерт',
    upgrade: 'lemon',
    ingredients: [portion('lemon', 0.5), portion('yog', 100)],
    extras: ['мёд'],
    source: {
      publisher: 'The Schmidty Wife',
      url: 'https://theschmidtywife.com/lemon-whipped-greek-yogurt/',
    },
    instructions:
      'Вымой лимон и мелко натри жёлтую часть цедры. Разотри с 1 ч. л. мёда и взбей венчиком с холодным густым йогуртом. Добавляй сок по каплям, пробуя крем, и охлади 20 минут.',
  },
  {
    id: 'tarator',
    name: 'Таратор с мятой',
    category: 'Суп',
    upgrade: 'yog',
    ingredients: [portion('yog', 150), portion('cuke', 1), portion('mint', 1)],
    extras: ['вода', 'соль', 'чеснок'],
    source: {
      publisher: 'Kalyn’s Kitchen',
      url: 'https://kalynskitchen.com/tarator-soup-chilled-cucumber-yogurt-soup/',
    },
    instructions:
      'Размешай йогурт с 100 мл ледяной воды до однородности. Мелко нарежь огурец, разотри чеснок с солью и поруби мяту. Соедини всё в миске и охлади 15 минут перед подачей.',
  },
  {
    id: 'crispyPita',
    name: 'Хрустящая пита',
    category: 'Сэндвич',
    upgrade: 'pita',
    ingredients: [portion('pita', 1), portion('tom', 1), portion('peas', 80)],
    extras: ['масло', 'соль'],
    source: {
      publisher: 'HelloFresh',
      url: 'https://www.hellofresh.com/recipes/sheet-pan-chickpea-shawarma-pita-pockets-60dc85358634520dfb500df2',
    },
    instructions:
      'Обсуши готовый нут и подрумянь на масле. Добавь нарезанный томат, посоли и выпари лишний сок, чтобы пита не размокла. Наполни кармашек, слегка смажь снаружи маслом и обжарь до хруста с обеих сторон.',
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
    source: {
      publisher: 'NDTV Food',
      url: 'https://food.ndtv.com/recipe-mint-lassi-486421',
    },
    instructions:
      'Сними листья мяты со стеблей и измельчи в блендере с 80 мл холодной воды. Добавь йогурт и 1 ч. л. мёда, взбей до пенки. Влей немного лимонного сока по вкусу и сразу подавай.',
  },
  {
    id: 'omelet',
    name: 'Омлет',
    category: 'Завтрак',
    ingredients: [portion('egg', 2), portion('milk', 40)],
    extras: ['масло', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/11111/omlet-s-molokom-na-skovorode',
    },
    instructions:
      'Вилкой смешай яйца с молоком и солью, не взбивая в пену. Смажь маслом небольшую сковороду, прогрей и влей смесь. Накрой и готовь на слабом огне до плотной середины, затем сложи омлет пополам.',
    riddle:
      'Под крышкой я становлюсь пышным облаком. К завтраку поспеши, пока не осел.',
  },
  {
    id: 'tomatoToast',
    name: 'Бутерброд с томатом',
    category: 'Сэндвич',
    ingredients: [portion('bread', 2), portion('tom', 1)],
    extras: ['масло', 'соль', 'чеснок'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/27361/brusketta',
    },
    instructions:
      'Подрумянь хлеб на сухой сковороде с обеих сторон и натри тёплый мякиш срезом чеснока. Нарежь спелый томат и дай стечь лишнему соку. Выложи томат на хлеб, посоли, сбрызни маслом и сразу подавай.',
  },
  {
    id: 'porridge',
    name: 'Рисовая каша',
    category: 'Завтрак',
    ingredients: [portion('milk', 180), portion('rice', 100)],
    extras: ['соль', 'сахар', BUTTER],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/58065/risovaja-kasha-na-moloke',
    },
    instructions:
      'Переложи готовый рис в небольшой сотейник с толстым дном и влей молоко. Доведи до слабого кипения и вари 8–10 минут, часто помешивая. Когда каша загустеет, добавь щепотку соли, сахар по вкусу и кусочек масла.',
  },
  {
    id: 'homeSalad',
    name: 'Картофельный салат',
    category: 'Салат',
    ingredients: [portion('potato', 2), portion('cuke', 0.5)],
    extras: ['масло', 'соль', 'укроп'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/88663-salat-s-kartofelem-i-ogurcom',
    },
    instructions:
      'Отвари картофель в мундире до мягкости, остуди и очисти. Нарежь картофель и огурец кубиками, мелко поруби укроп. Заправь маслом, посоли и бережно перемешай, чтобы картофель сохранил форму.',
  },
  {
    id: 'friedEgg',
    name: 'Яичница с томатом',
    category: 'Завтрак',
    upgrade: 'egg',
    ingredients: [portion('egg', 2), portion('tom', 1)],
    extras: ['масло', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/55915/jaichnica-s-pomidorami-i-lukom',
    },
    instructions:
      'Нарежь томат дольками, обжарь в масле, пока почти весь сок не выпарится. Раздвинь дольки и разбей яйца в углубления, не повредив желтки. Посоли и готовь на небольшом огне под крышкой до загустения белков и желтков.',
  },
  {
    id: 'frenchToast',
    name: 'Гренки',
    category: 'Завтрак',
    upgrade: 'bread',
    ingredients: [portion('bread', 2), portion('egg', 1), portion('milk', 50)],
    extras: [BUTTER, 'сахар'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/190684-sladkie-grenki-s-molokom-i-iaitsom',
    },
    instructions:
      'Размешай яйцо с молоком и 1 ч. л. сахара. Окуни хлеб в смесь с двух сторон и дай лишней жидкости стечь. На сливочном масле подрумянь обе стороны и прогрей под крышкой, пока середина не схватится.',
  },
  {
    id: 'shake',
    name: 'Мятное молоко',
    category: 'Напиток',
    upgrade: 'milk',
    ingredients: [portion('milk', 200), portion('mint', 2)],
    extras: ['мёд'],
    source: {
      publisher: 'Повар.ру',
      url: 'https://povar.ru/recipes/myatnoe_moloko-90862.html',
    },
    instructions:
      'Промой и слегка разомни листья мяты. Прогрей с молоком до первых пузырьков, сними с огня и оставь под крышкой на 5 минут. Процеди, слегка остуди и добавь 1 ч. л. мёда.',
  },
  {
    id: 'mash',
    name: 'Пюре',
    category: 'Гарнир',
    upgrade: 'potato',
    ingredients: [portion('potato', 2), portion('milk', 60)],
    extras: ['соль', BUTTER],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/57884/klassicheskoe-domashnee-kartofelnoe-pjure',
    },
    instructions:
      'Нарежь очищенный картофель равными кусками и отвари в подсоленной воде до мягкости. Слей воду и подсуши картофель в горячей кастрюле минуту. Разомни толкушкой с маслом, постепенно подливая горячее молоко.',
  },
];

export const RECIPES: Recipe[] = [...CATALOG.map(withWish), ...RUSSIAN];
