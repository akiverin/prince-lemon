import {
  BUTTER,
  GASTRONOM,
  FOOD,
  portion,
  withWish,
  type Recipe,
  type RecipeEntry,
} from './types';

const COOK = 'Аймкук';
const DRY_YEAST = 'сухие дрожжи';

const HOME_RECIPES: RecipeEntry[] = [
  {
    id: 'blini',
    name: 'Блины',
    category: 'Блины',
    ingredients: [
      portion('flour', 70),
      portion('milk', 160),
      portion('egg', 1),
    ],
    extras: ['соль', 'сахар', 'масло'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/56588/tonkie-bliny-na-moloke',
    },
    instructions:
      'Взбей яйцо с солью, 1 ч. л. сахара и половиной молока. Вмешай муку, разбей комочки венчиком и влей остальное молоко. Дай тесту постоять 15 минут. Смажь горячую сковороду маслом, налей тесто тонким слоем и переверни блин, когда края зарумянятся.',
    riddle: 'На сковороде я один, на тарелке у меня целая стопка друзей.',
  },
  {
    id: 'syrniki',
    name: 'Сырники',
    category: 'Завтрак',
    ingredients: [
      portion('curd', 180),
      portion('egg', 1),
      portion('flour', 40),
    ],
    extras: ['сахар', 'масло'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/43179/klassicheskie-syrniki-na-skovorode',
    },
    instructions:
      'Если творог влажный, отожми его через марлю. Разотри с яйцом и 1 ст. л. сахара. Вмешай 30 г муки, сформируй шайбы и обваляй в оставшейся муке. Подрумянь в масле на среднем огне по 3–4 минуты с каждой стороны и прогрей под крышкой до готовности.',
    riddle: 'На завтрак мне подрумянили бока, а серединка осталась нежной.',
  },
  {
    id: 'charlotte',
    name: 'Шарлотка',
    category: 'Выпечка',
    ingredients: [portion('apple', 1), portion('egg', 1), portion('flour', 40)],
    extras: ['сахар', 'масло'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/30807/pyshnaya-sharlotka-s-yablokami',
    },
    instructions:
      'Взбей яйцо с 30 г сахара до пышной светлой пены. Лопаткой вмешай просеянную муку движениями снизу вверх. Выложи тонкие дольки яблока в небольшую форму, смазанную маслом, и залей тестом. Пеки при 180 °C около 25 минут до сухой шпажки.',
    riddle:
      'Когда сад приносит урожай, я расту в духовке. К чаю отрежь мне уголок.',
  },
  {
    id: 'buckMilk',
    name: 'Гречка с молоком',
    category: 'Каша',
    ingredients: [portion('buckwheat', 60), portion('milk', 150)],
    extras: ['вода', 'соль', BUTTER],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/25608/grechnevaja-kasha-na-moloke',
    },
    instructions:
      'Перебери и промой гречку, залей 120 мл воды, слегка посоли. Доведи до кипения и вари под крышкой 15 минут на слабом огне. Влей горячее молоко, потоми ещё 5 минут и добавь кусочек масла.',
  },
  {
    id: 'zapekanka',
    name: 'Творожная запеканка',
    category: 'Завтрак',
    ingredients: [portion('curd', 180), portion('egg', 1)],
    extras: ['сахар', BUTTER, 'ваниль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/26007/tvorozhnaja-zapekanka-bez-manki-i-muki-v-duhovke',
    },
    instructions:
      'Разотри творог с ванилью и 1 ст. л. сахара. Взбей яйцо до пышной пены и аккуратно вмешай в творог. Выложи в смазанную маслом форму и пеки при 180 °C около 30 минут до плотной середины.',
  },
  {
    id: 'oladyi',
    name: 'Яблочные оладьи',
    category: 'Завтрак',
    ingredients: [
      portion('flour', 80),
      portion('apple', 1),
      portion('milk', 70),
    ],
    extras: ['разрыхлитель', 'масло', 'соль'],
    source: {
      publisher: COOK,
      url: 'https://www.iamcook.ru/showrecipe/5884',
    },
    instructions:
      'Смешай муку со щепоткой соли и ½ ч. л. разрыхлителя. Добавь молоко и крупно натёртое яблоко, перемешай до густоты сметаны. Выкладывай ложкой в разогретое масло и жарь на умеренном огне по 2–3 минуты с каждой стороны, пока внутри не останется сырого теста.',
  },
  {
    id: 'shchi',
    name: 'Щи',
    category: 'Суп',
    ingredients: [
      portion('cabbage', 100),
      portion('potato', 1),
      portion('carrot', 40),
    ],
    extras: ['вода', 'лук', 'масло', 'лавровый лист', 'соль'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/210501-postnye-shchi-iz-svezhei-kapusty',
    },
    instructions:
      'Нашинкуй капусту, нарежь картофель кубиками. Опусти их в 300 мл кипятка и вари 10 минут. Припусти лук и тёртую морковь на масле, переложи в кастрюлю. Посоли, добавь лавровый лист и вари до мягкости овощей, затем вынь лист.',
    riddle: 'Мы с кашей давно попали в одну пословицу. Налей меня погуще.',
  },
  {
    id: 'vinaigrette',
    name: 'Винегрет',
    category: 'Салат',
    ingredients: [
      portion('beet', 100),
      portion('potato', 1),
      portion('carrot', 50),
    ],
    extras: ['солёный огурец', 'лук', 'масло'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/47040/vinegret-klassicheskij',
    },
    instructions:
      'Свёклу отвари отдельно от картофеля и моркови, остуди и очисти корнеплоды. Нарежь их и солёный огурец мелкими кубиками, поруби лук. Заправь свёклу маслом и только потом смешай с остальными овощами, чтобы сохранить их цвет.',
    riddle: 'Соседи в миске были разного цвета. Перемешали — и все покраснели.',
  },
  {
    id: 'svekolnik',
    name: 'Свекольник',
    category: 'Суп',
    ingredients: [
      portion('beet', 120),
      portion('cuke', 0.5),
      portion('egg', 1),
    ],
    extras: ['вода', 'укроп', 'уксус', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/21743/klassicheskij-holodnyj-svekolnik',
    },
    instructions:
      'Нарежь свёклу соломкой и отвари до мягкости в 300 мл воды с каплей уксуса. Остуди свёклу в отваре и охлади в холодильнике. Свари яйцо вкрутую, остуди и нарежь вместе с огурцом. Добавь в холодный отвар, посоли и посыпь укропом.',
  },
  {
    id: 'buckMush',
    name: 'Гречка с грибами',
    category: 'Горячее',
    ingredients: [portion('buckwheat', 70), portion('mushroom', 120)],
    extras: ['вода', 'лук', 'масло', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/31189/grechka-s-gribami',
    },
    instructions:
      'Нарежь грибы пластинками и обжарь на широкой сковороде до выпаривания влаги. Добавь масло и рубленый лук, подрумянь. Всыпь промытую гречку, посоли и влей 150 мл горячей воды. Томи под крышкой 15–20 минут до мягкости крупы.',
  },
  {
    id: 'ukha',
    name: 'Уха',
    category: 'Суп',
    ingredients: [
      portion('fish', 120),
      portion('potato', 1),
      portion('carrot', 40),
    ],
    extras: ['вода', 'лук', 'лавровый лист', 'соль', 'укроп'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/60779/klassicheskaya-uha-iz-rechnoj-ryby',
    },
    instructions:
      'Нарежь картофель и морковь, опусти с луком в 300 мл кипящей воды. Посоли и вари почти до мягкости картофеля. Проверь филе на косточки, нарежь кусочками и добавь с лавровым листом. Вари при слабом кипении до 63 °C в центре рыбы, убери лист и добавь укроп.',
    riddle: 'Особенно хороша с дымком, когда котелок ещё висит над костром.',
  },
  {
    id: 'pelmeni',
    name: 'Пельмени',
    category: 'Горячее',
    ingredients: [portion('mince', 100), portion('flour', 90)],
    extras: ['вода', 'лук', 'соль', 'перец'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/20582/pelmeni-s-sochnym-farshem',
    },
    instructions:
      'Замеси плотное тесто из муки, соли и 45 мл воды, оставь под полотенцем на 20 минут. Смешай фарш с мелко нарезанным луком, солью и перцем. Тонко раскатай тесто, вырежи кружки, разложи начинку и плотно защипни края. Вари в подсоленной воде до 74 °C в центре начинки.',
    riddle: 'Нас лепят всей семьёй. В кастрюлю ныряем, а потом всплываем.',
  },
  {
    id: 'jelly',
    name: 'Кисель',
    category: 'Напиток',
    ingredients: [portion('berry', 60), portion('apple', 0.5)],
    extras: ['вода', 'картофельный крахмал', 'сахар'],
    source: {
      publisher: COOK,
      url: 'https://www.iamcook.ru/showrecipe/27872',
    },
    instructions:
      'Провари ягоды и дольки яблока в 250 мл воды с сахаром 5 минут. Протри через сито и верни отвар на огонь. Разведи 2 ч. л. крахмала в 30 мл холодной воды и тонкой струйкой влей в отвар, постоянно помешивая. Сними с огня при первых пузырьках.',
  },
  {
    id: 'berryCurd',
    name: 'Творог с ягодами',
    category: 'Завтрак',
    ingredients: [portion('curd', 150), portion('berry', 80)],
    extras: ['мёд'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/152274-tvorog-s-iagodami-1668591688',
    },
    instructions:
      'Промой свежие ягоды, обсуши на полотенце. Разомни половину с 1 ч. л. мёда. Разрыхли творог вилкой, полей ягодным соусом и добавь оставшиеся ягоды.',
  },
  {
    id: 'slaw',
    name: 'Салат из капусты',
    category: 'Салат',
    ingredients: [portion('cabbage', 120), portion('carrot', 50)],
    extras: ['соль', 'масло', 'уксус'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/60811/salat-iz-svezhej-kapusty-i-morkovi-kak-v-stolovoj',
    },
    instructions:
      'Тонко нашинкуй капусту, слегка посоли и обомни руками, чтобы появился сок. Добавь крупно натёртую морковь. Заправь маслом с несколькими каплями уксуса и оставь на 10 минут.',
  },
  {
    id: 'mushrooms',
    name: 'Грибы в сметане',
    category: 'Горячее',
    ingredients: [portion('mushroom', 180), portion('sour', 50)],
    extras: ['лук', 'масло', 'соль', 'укроп'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/63712/tushenye-shampinony-v-smetane',
    },
    instructions:
      'Нарежь шампиньоны пластинками и обжарь в масле одним слоем до румяных краёв. Добавь лук, перемешай и готовь до мягкости. Убавь огонь, посоли и вмешай сметану. Прогрей без бурного кипения и посыпь укропом.',
  },
  {
    id: 'patties',
    name: 'Домашние котлеты',
    category: 'Горячее',
    ingredients: [portion('mince', 150), portion('bread', 1)],
    extras: ['вода', 'лук', 'масло', 'соль', 'перец'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/46071/domashnie-kotlety-na-skovorode',
    },
    instructions:
      'Размочи хлеб без корки в воде и слегка отожми. Вымеси фарш с хлебом, тёртым луком, солью и перцем. Мокрыми руками слепи котлеты, подрумянь с двух сторон в масле. Подлей немного воды и туши под крышкой до 74 °C в центре.',
  },
  {
    id: 'friedPotatoes',
    name: 'Картошка с грибами',
    category: 'Горячее',
    ingredients: [portion('potato', 2), portion('mushroom', 120)],
    extras: ['масло', 'лук', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/58957/zharenaya-kartoshka-s-gribami-i-lukom',
    },
    instructions:
      'Нарежь шампиньоны и обжарь с луком в масле, затем переложи на тарелку. Нарежь картофель брусочками, промой и обсуши. Обжарь на широкой сковороде до мягкости и румяной корочки, переворачивая лопаткой. Верни грибы, прогрей и посоли.',
  },
  {
    id: 'pirogi',
    name: 'Пирожки с капустой',
    category: 'Выпечка',
    upgrade: 'flour',
    ingredients: [
      portion('flour', 100),
      portion('cabbage', 100),
      portion('milk', 60),
    ],
    extras: ['масло', DRY_YEAST, 'соль', 'сахар'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/25426/skorospelye-pirozhki-s-kapustoj',
    },
    instructions:
      'Замеси тесто из муки, тёплого молока, 1 г дрожжей, 1 ст. л. масла, соли и щепотки сахара. Накрой и дай подняться вдвое. Потуши тонко нарезанную капусту до мягкости и остуди. Заверни начинку в лепёшки, положи швом вниз, дай постоять 15 минут и пеки при 190 °C около 20 минут.',
  },
  {
    id: 'vatrushka',
    name: 'Ватрушка',
    category: 'Выпечка',
    upgrade: 'curd',
    ingredients: [
      portion('curd', 70),
      portion('flour', 80),
      portion('milk', 50),
    ],
    extras: ['масло', DRY_YEAST, 'сахар', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/63667/vatrushki-s-tvorogom',
    },
    instructions:
      'Замеси тесто из муки, тёплого молока, 1 г дрожжей, 1 ст. л. масла, соли и щепотки сахара. Дай подняться вдвое и скатай по шарику на порцию. Через 15 минут вдави в каждый шарик дно стакана и заполни углубление творогом с 1 ч. л. сахара. Пеки при 180 °C около 25 минут.',
    riddle: 'Я румяное колечко из печи, а в серединке сладкое озерцо.',
  },
  {
    id: 'bakedApple',
    name: 'Печёное яблоко',
    category: 'Десерт',
    upgrade: 'apple',
    ingredients: [portion('apple', 1), portion('curd', 50)],
    extras: ['корица', 'мёд'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/51247/zapechyonnoe-yabloko-s-tvorogom',
    },
    instructions:
      'Вырежи сердцевину, оставив донышко целым. Разотри творог с корицей и заполни углубление. Пеки в форме при 180 °C около 20 минут до мягкости мякоти, слегка остуди и полей мёдом.',
  },
  {
    id: 'krupenik',
    name: 'Крупеник',
    category: 'Завтрак',
    upgrade: 'buckwheat',
    ingredients: [
      portion('buckwheat', 50),
      portion('curd', 100),
      portion('egg', 1),
    ],
    extras: ['вода', BUTTER, 'сахар', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/32802/krupenik-iz-grechki-s-tvorogom',
    },
    instructions:
      'Отвари гречку в 100 мл подсоленной воды и остуди. Разотри творог с яйцом и 1 ст. л. сахара, вмешай гречку. Выложи в смазанную маслом форму и разровняй. Пеки при 180 °C около 30 минут до плотной середины и подожди 10 минут перед нарезкой.',
  },
  {
    id: 'beetSalad',
    name: 'Свёкла со сметаной',
    category: 'Салат',
    upgrade: 'beet',
    ingredients: [portion('beet', 150), portion('sour', 40)],
    extras: ['соль', 'чеснок'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/198854-sviokla-so-smetanoi-i-chesnokom-1700155890',
    },
    instructions:
      'Отвари свёклу в кожуре до мягкости, остуди и очисти. Натри свёклу крупно, а чеснок мелко. Смешай со сметаной и посоли перед подачей.',
  },
  {
    id: 'golubtsy',
    name: 'Голубцы',
    category: 'Горячее',
    upgrade: 'cabbage',
    ingredients: [
      portion('cabbage', 150),
      portion('mince', 100),
      portion('rice', 60),
    ],
    extras: ['вода', 'лук', 'соль', 'томатная паста'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/11827/golubcy',
    },
    instructions:
      'Опусти капустные листья в кипяток до гибкости, срежь утолщения. Смешай фарш с готовым рисом, измельчённым луком и солью. Заверни начинку конвертами и уложи швом вниз. Разведи 1 ст. л. томатной пасты в 200 мл горячей воды, залей голубцы и туши под крышкой до мягкой капусты и 74 °C в центре начинки.',
  },
  {
    id: 'carrotCutlets',
    name: 'Морковные котлеты',
    category: 'Горячее',
    upgrade: 'carrot',
    ingredients: [
      portion('carrot', 200),
      portion('egg', 1),
      portion('flour', 30),
    ],
    extras: ['соль', 'масло'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/210008-morkovnye-kotlety-iz-varenoi-morkovi',
    },
    instructions:
      'Отвари морковь до мягкости, остуди, натри и слегка отожми. Вмешай яйцо, соль и две трети муки. Обваляй небольшие плоские котлеты в оставшейся муке. Подрумянь на масле с обеих сторон и прогрей под крышкой до готовности.',
  },
  {
    id: 'mushroomSoup',
    name: 'Грибной суп',
    category: 'Суп',
    upgrade: 'mushroom',
    ingredients: [
      portion('mushroom', 100),
      portion('potato', 1),
      portion('carrot', 40),
    ],
    extras: ['лук', 'вода', 'масло', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/61063/gribnoj-sup-iz-shampinonov-s-kartofelem',
    },
    instructions:
      'Опусти картофельные кубики в 300 мл кипятка. Пока варится картофель, обжарь на масле нарезанные шампиньоны, лук и морковь до золотистых краёв. Переложи в суп, посоли и вари на слабом огне до мягкости картофеля.',
  },
  {
    id: 'okroshka',
    name: 'Окрошка',
    category: 'Суп',
    upgrade: 'sour',
    ingredients: [
      portion('sour', 40),
      portion('cuke', 0.5),
      portion('potato', 1),
    ],
    extras: ['квас', 'зелёный лук', 'укроп', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/49149/okroshka-klassicheskaya-na-kvase',
    },
    instructions:
      'Отвари картофель в мундире, остуди и очисти. Нарежь картофель и огурец одинаковыми мелкими кубиками. Разотри зелёный лук и укроп с солью до появления сока и добавь к овощам. Перед подачей залей 200 мл холодного кваса и заправь сметаной.',
    riddle: 'В жару салат вдруг попросил глубокую тарелку и ложку.',
  },
  {
    id: 'fishPie',
    name: 'Рыбный расстегай',
    category: 'Выпечка',
    upgrade: 'fish',
    ingredients: [
      portion('fish', 90),
      portion('flour', 90),
      portion('milk', 55),
    ],
    extras: [DRY_YEAST, 'масло', 'лук', 'соль'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/59171/rasstegai-s-ryboj-iz-drozhzhevogo-testa-v-duhovke',
    },
    instructions:
      'Замеси тесто из муки, тёплого молока, 1 г дрожжей, соли и 1 ст. л. масла, дай подняться вдвое. Удали из рыбы косточки, нарежь филе и обжарь с луком. Слепи лодочки с начинкой, оставив сверху отверстие. Пеки при 190 °C около 25 минут до румяной корочки и 63 °C внутри рыбы.',
  },
  {
    id: 'meatballs',
    name: 'Ёжики с рисом',
    category: 'Горячее',
    upgrade: 'mince',
    ingredients: [portion('mince', 120), portion('rice', 60)],
    extras: ['лук', 'вода', 'соль', 'томатная паста'],
    source: {
      publisher: GASTRONOM,
      url: 'https://www.gastronom.ru/recipe/48580/ezhiki-v-tomatnom-souse',
    },
    instructions:
      'Смешай фарш с готовым остывшим рисом, тёртым луком и солью. Скатай небольшие шарики и уложи в сотейник одним слоем. Разведи 1 ст. л. томатной пасты в 150 мл горячей воды. Залей ёжики и туши под крышкой на слабом огне до 74 °C в центре.',
  },
  {
    id: 'mors',
    name: 'Морс',
    category: 'Напиток',
    upgrade: 'berry',
    ingredients: [portion('berry', 80), portion('lemon', 0.5)],
    extras: ['вода', 'сахар'],
    source: {
      publisher: FOOD,
      url: 'https://food.ru/recipes/11855-prostoi-kliukvennyi-mors',
    },
    instructions:
      'Разомни свежие промытые ягоды и отожми сок через сито. Выжимки провари 5 минут в 250 мл воды и процеди. Раствори сахар в тёплом отваре, остуди, верни ягодный сок и добавь лимонный по вкусу.',
  },
];

export const RUSSIAN: Recipe[] = HOME_RECIPES.map(withWish);
