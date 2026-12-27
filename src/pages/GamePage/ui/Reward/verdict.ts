import type { Course } from 'contexts/game/model/GameStore/save';
import type { Mood } from 'entities/Prince/ui/Prince';

const REVIEWS: Record<string, string> = {
  blini: 'Стопка выше короны! Одобряю.',
  syrniki: 'Круглые, как мои щёки!',
  charlotte: 'Мне уголок. Со всех сторон.',
  buckMilk: 'Крупинка к крупинке. Как на параде!',
  zapekanka: 'Вот бы подушку с такой корочкой!',
  oladyi: 'Румянее меня. Как им это удалось?',
  shchi: 'Щи да каша — воля наша!',
  vinaigrette: 'Весь двор теперь в лиловом!',
  svekolnik: 'Розовые усы! У меня же нет усов…',
  buckMush: 'Весь лес поместился в ложке!',
  ukha: 'Кот уже просит аудиенции.',
  pelmeni: 'Я их пересчитал. Одного уже нет.',
  jelly: 'Ложка стоит. Я аплодирую!',
  berryCurd: 'Ягоды, как рубины. Съедобные!',
  slaw: 'Хруст слышали во дворце!',
  mushrooms: 'Я за грибами! То есть за добавкой.',
  patties: 'Спрячу одну под корону.',
  friedPotatoes: 'Хрустеть разрешаю даже за столом!',
  pirogi: 'Один мне. Остальные тоже мне.',
  vatrushka: 'Солнышко к чаю! Красота.',
  bakedApple: 'Вот чем пахнет тёплая осень!',
  krupenik: 'Ещё кусочек. Для верности.',
  beetSalad: 'Так вот откуда у меня румянец!',
  golubtsy: 'Подарки в зелёной обёртке!',
  carrotCutlets: 'Рыжие! Как наш кот.',
  mushroomSoup: 'Грибная поляна с берегами!',
  okroshka: 'Прохлада! Даже листик расправился.',
  fishPie: 'Он сам открыл рот от восторга!',
  meatballs: 'А ёжики-то совсем не колются!',
  mors: 'За шефа! До последней капли.',
  bowl: 'Миску побольше! С корону.',
  lemonRice: 'Знакомый аромат. Очень знакомый…',
  sunnyPeas: 'Горошины строятся за добавкой!',
  tzatziki: 'Придётся облизать ложку!',
  bigSalad: 'С кислинкой. Весь в меня!',
  nutSalad: 'У этого салата сытный характер!',
  pitaPocket: 'Карман для обеда! Гениально.',
  lemonade: 'Какой я всё-таки освежающий!',
  tomatoRice: 'Рис зарделся от похвалы!',
  hummus: 'Гладко, как на дворцовом катке!',
  quickSalad: 'Шеф, ты быстрее моей вилки!',
  coldSoup: 'Вот он, отпуск в тарелке!',
  cream: 'Родной вкус до мурашек!',
  tarator: 'Ложку на воду! Курс на мяту.',
  crispyPita: 'Тсс… Слышишь этот хруст?',
  lassi: 'Ух! Мороз по цедре!',
  omelet: 'Пышный, как моя мантия!',
  tomatoToast: 'Вот бы ещё этаж!',
  porridge: 'Эта ложка пойдёт за второй.',
  homeSalad: 'Как дома. Только я во дворце!',
  friedEgg: 'Кто подал солнце на завтрак?',
  frenchToast: 'Объявляю утро хрустящим!',
  shake: 'Пенные усы мне к лицу?',
  mash: 'Нежно! Как облако в мундире.',
};
const SURPRISES = [
  'Я заказывал другое… Но тарелку оставь!',
  'Не по указу, зато по вкусу!',
  'Вот это поворот! Дай-ка ложку.',
  'Шеф, ты меня переубедил!',
];
const ENCORES = [
  'На бис! Даже ложка хлопает.',
  'Узнаю почерк шефа!',
  'Любимая классика. Ещё порцию!',
  'Я помню этот вкус до крошки!',
];

export const verdict = (
  course: Course,
  day: number,
  count: number,
): { mood: Mood; text: string } => {
  const index = day + count;

  if (!course.matched) {
    return { mood: 'surprise', text: SURPRISES[index % SURPRISES.length] };
  }
  if (day > 1 && count === 1 && course.bonus !== 'new') {
    return { mood: 'wink', text: 'Шеф, ты читаешь мои мысли!' };
  }
  if (course.bonus === 'new' || index % 2 === 0) {
    return { mood: 'feast', text: REVIEWS[course.id] ?? 'Шеф, снимаю корону!' };
  }

  return {
    mood: 'wink',
    text: ENCORES[Math.floor(index / 2) % ENCORES.length],
  };
};
