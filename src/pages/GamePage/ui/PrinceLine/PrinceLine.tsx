import * as React from 'react';

import Prince, { type Mood } from 'entities/Prince/ui/Prince';
import { BONUS, COURSES } from 'entities/Recipe/model/rules';
import { BaseClickable } from 'shared/ui/BaseClickable';

import s from './PrinceLine.module.scss';

const ASIDES = [
  'Корона ровно сидит?',
  'Шеф, только не в чай!',
  'Тише… Ложка что-то чует.',
  'Кислый? Я сосредоточен.',
  'Где мой трон? А, вот табурет!',
  'Это живот урчит. Я молчал.',
  'Сниму корону. Добавка важнее!',
  'Шеф, мне ложку побольше!',
];

type Props = {
  text: string;
  mood: Mood;
  order?: { index: number; title: string; matched?: boolean };
};

const PrinceLine: React.FC<Props> = ({ mood, text, order }) => {
  const [aside, setAside] = React.useState<{
    line: string;
    mood: Mood;
    index: number;
  } | null>(null);
  const active = aside?.line === text && aside.mood === mood ? aside.index : 0;
  const turns = React.useRef(0);
  const greet = React.useCallback(() => {
    turns.current = (turns.current % ASIDES.length) + 1;
    setAside({ line: text, mood, index: turns.current });
  }, [text, mood]);

  React.useEffect(() => {
    if (!aside) {
      return;
    }
    const timer = window.setTimeout(() => setAside(null), 2100);

    return () => window.clearTimeout(timer);
  }, [aside]);

  const words = active ? ASIDES[active - 1] : text;

  return (
    <div className={s.root}>
      <BaseClickable
        className={s.root__prince}
        aria-label="Поздороваться с принцем"
        data-sound="prince"
        disabled={mood === 'cooking'}
        onClick={greet}
      >
        <Prince mood={active ? (active % 2 ? 'wink' : 'surprise') : mood} />
      </BaseClickable>
      <div
        className={s.root__bubble}
        aria-live="polite"
        aria-atomic="true"
        data-long={words.length > 50}
      >
        {order && (
          <div className={s.root__order}>
            <span>
              {order.index}/{COURSES}
            </span>
            <b>{order.title}</b>
            <em data-met={order.matched}>+{BONUS}</em>
          </div>
        )}
        <strong key={words} className={s.root__speech}>
          {words}
        </strong>
      </div>
    </div>
  );
};

export default PrinceLine;
