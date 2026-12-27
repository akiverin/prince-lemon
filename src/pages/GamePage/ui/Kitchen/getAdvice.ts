import type { GameStore } from 'contexts/game/model/GameStore';
import type { Mood } from 'entities/Prince/ui/Prince';
import { includesCard } from 'entities/Recipe/model/rules';

type Advice = { heading: string; text: string; mood: Mood };
const REQUESTS: Record<string, string> = {
  Блины: 'Стопку повыше, шеф!',
  Завтрак: 'Я проснулся. Аппетит тоже!',
  Горячее: 'Пусть пар дойдёт до короны!',
  Суп: 'Ложка наготове, шеф!',
  Напиток: 'За здоровье повара!',
  Закуска: 'Для разминки моих щёк!',
  Десерт: 'Для сладкого я место оставил.',
  Боул: 'Миску мне. Самую глубокую!',
  Каша: 'Сегодня завтрак богатырский!',
  Сэндвич: 'Что бы съесть на ходу?',
  Салат: 'Хочу услышать хруст!',
  Выпечка: 'Пусть во дворце пахнет пекарней!',
  Соус: 'Мне бы во что макнуть!',
  Гарнир: 'Пора заполнить край тарелки.',
};
const MISTAKES = [
  'Ой, даже корона набекрень!',
  'На тарелке переполох!',
  'Ложка просит пощады!',
  'Кажется, я немного позеленел.',
  'Это мы коту не покажем.',
  'Хм… Отменяю свой указ!',
];
const COOKING = [
  'Тихо! Там что-то булькает…',
  'Носом чую… А где мой нос?',
  'Ложку к бою!',
];
const READY = ['Да-да, именно это!', 'То, что я заказал!', 'Подавай, шеф!'];
const ALTERNATIVE = [
  'Не мой заказ… А можно пробу?',
  'Я просил другое. Но пахнет вкусно!',
  'Вне меню? Любопытно!',
];

const orderLine = (store: GameStore): Advice => {
  const {
    guest,
    mystery,
    data: { selected, day },
  } = store;
  const repeat = !store.freshOptions.length;
  const heading = selected.length
    ? 'Что добавим?'
    : repeat
      ? 'Знакомые блюда'
      : 'Выбери 2–3 карты';
  const request = guest && (day % 2 ? REQUESTS[guest.category] : guest.wish);
  const text =
    mystery && guest?.riddle
      ? guest.riddle
      : repeat && store.offers.length
        ? 'Повторим? За новым — в магазин!'
        : (request ?? guest?.wish ?? 'Удиви меня, шеф!');

  return { heading, mood: selected.length ? 'thinking' : 'order', text };
};

export const getAdvice = (store: GameStore): Advice => {
  const { match, preview, data, menu, animating } = store;
  const { day, selected } = data;
  const turn = (day + menu.length - 1) % 3;

  if (match && preview) {
    if (animating) {
      return { heading: match.name, mood: 'cooking', text: COOKING[turn] };
    }

    return {
      heading: match.name,
      mood: preview.matched ? 'excited' : 'surprise',
      text: preview.matched ? READY[turn] : ALTERNATIVE[turn],
    };
  }
  const extendible =
    selected.length === 2 &&
    store.options.some(
      (r) =>
        selected.every((card) => includesCard(r, card)) &&
        r.ingredients.every(({ id }) => store.kitchenCards.includes(id)),
    );

  if (selected.length >= 2 && !extendible) {
    if (match && menu.includes(match)) {
      return {
        heading: 'Уже в меню',
        mood: 'puzzled',
        text: 'Дежавю! Я это уже ел.',
      };
    }
    if (match?.upgrade) {
      return {
        heading: 'Нужна карта II',
        mood: 'puzzled',
        text: 'За улучшением — в магазин!',
      };
    }
    const index = selected.reduce(
      (sum, id) => sum + store.kitchenCards.indexOf(id),
      day,
    );

    return {
      heading: 'Замени карту',
      mood: 'puzzled',
      text: MISTAKES[index % MISTAKES.length],
    };
  }

  return orderLine(store);
};
