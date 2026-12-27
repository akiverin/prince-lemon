import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import type { BookTab } from 'contexts/game/model/GameStore/types';
import { NAMES } from 'entities/Recipe/model/catalog';
import { isCoastal } from 'entities/Recipe/model/rules';
import { RUSSIAN } from 'entities/Recipe/model/russian';
import Stickers from 'features/awards/ui/Stickers';
import CardViewer from 'features/collection/ui/CardViewer';
import ActionButton from 'shared/ui/ActionButton';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconCheck from 'shared/ui/icons/IconCheck';
import IconChevronRight from 'shared/ui/icons/IconChevronRight';
import IconLock from 'shared/ui/icons/IconLock';
import IconSearch from 'shared/ui/icons/IconSearch';

import Coast from '../Coast';

import s from './Book.module.scss';

const SECTIONS = { recipes: 'Рецепты', home: 'Моя полка', awards: 'Наклейки' };
const FILTERS = {
  all: 'Все',
  russian: 'Русская кухня',
  coast: 'У моря',
};
const Book: React.FC = () => {
  const store = useGameStore();
  const { bookTab, data, book } = store;
  const [filter, filterBy] = React.useState<keyof typeof FILTERS>('all');
  const [query, search] = React.useState('');
  const pool = store.pool;
  const updateQuery = (e: React.ChangeEvent<HTMLInputElement>) =>
    search(e.currentTarget.value);
  const normalize = (text: string) =>
    text.trim().toLowerCase().replaceAll('ё', 'е');
  const list = book.filter((r) => {
    if (!store.recipes.includes(r)) {
      return false;
    }
    if (filter === 'coast') {
      return isCoastal(r);
    }
    if (filter === 'russian') {
      return RUSSIAN.some((item) => item.id === r.id);
    }

    return true;
  });
  const opened = list.filter((r) => data.discovered.includes(r.id));
  const hidden = list.length - opened.length;
  const results = opened.filter((r) =>
    [r.name, ...r.ingredients.map((i) => NAMES[i.id])].some((text) =>
      normalize(text).includes(normalize(query)),
    ),
  );
  const back = React.useCallback(() => store.changeTab('kitchen'), [store]);

  return (
    <div className={s.root}>
      <h1>
        Моя книга{' '}
        <span>
          {data.discovered.length}/{book.length}
        </span>
      </h1>
      <div className={s.root__tabs}>
        {(Object.keys(SECTIONS) as BookTab[]).map((id) => (
          <BaseClickable
            key={id}
            value={id}
            aria-pressed={bookTab === id}
            onClickWithValue={store.changeBook}
          >
            {SECTIONS[id]}
          </BaseClickable>
        ))}
      </div>
      {bookTab === 'awards' && <Stickers />}
      {bookTab === 'home' && (
        <>
          <CardViewer label="Мои карты в 3D" />
          <p>Отметь продукты дома, чтобы исключить их из покупок.</p>
          <div className={s.root__shelf}>
            {pool.map((id) => (
              <BaseClickable
                aria-pressed={data.home.includes(id)}
                key={id}
                value={id}
                onClickWithValue={store.toggleHome}
              >
                <Art name={id} />
                {NAMES[id]}
                {data.home.includes(id) && <IconCheck size={18} stroke={3} />}
              </BaseClickable>
            ))}
          </div>
        </>
      )}
      {bookTab === 'recipes' && (
        <>
          <Coast />
          {data.coastUnlocked && (
            <div className={s.root__filters}>
              {(Object.keys(FILTERS) as Array<keyof typeof FILTERS>).map(
                (id) => (
                  <BaseClickable
                    key={id}
                    value={id}
                    aria-pressed={filter === id}
                    onClickWithValue={filterBy}
                  >
                    {FILTERS[id]}
                  </BaseClickable>
                ),
              )}
            </div>
          )}
          {!list.length && <p>Эти блюда появятся в следующей смене.</p>}
          {hidden > 0 && (
            <div className={s.root__secret}>
              {!opened.length && <IconLock size={17} />}
              <span>
                {opened.length
                  ? 'Открыто ' + opened.length + '/' + list.length
                  : 'Здесь появятся твои блюда'}
              </span>
              {!!opened.length && (
                <progress
                  aria-label="Открыто в разделе"
                  value={opened.length}
                  max={list.length}
                />
              )}
            </div>
          )}
          {(data.discovered.length >= 5 || query) && (
            <label className={s.root__search}>
              <IconSearch size={20} />
              <input
                type="search"
                aria-label="Поиск по открытым рецептам"
                placeholder="Блюдо или продукт"
                value={query}
                onChange={updateQuery}
              />
            </label>
          )}
          {query && !results.length && (
            <p>В открытых рецептах совпадений нет.</p>
          )}
          <div className={s.root__recipes} key={filter}>
            {results.map((recipe) => {
              const count = recipe.ingredients.filter(
                (i) => !data.home.includes(i.id),
              ).length;

              return (
                <BaseClickable
                  key={recipe.id}
                  className={s.root__recipe}
                  data-gold={data.covers.includes(recipe.id)}
                  value={recipe}
                  onClickWithValue={store.showRecipe}
                >
                  <div className={s.root__icon}>
                    <Art name={recipe.id} />
                  </div>
                  <div>
                    <strong>{recipe.name}</strong>
                    {!!data.home.length && (
                      <small>
                        {count
                          ? 'Дома ' +
                            (recipe.ingredients.length - count) +
                            '/' +
                            recipe.ingredients.length
                          : 'Продукты дома'}
                      </small>
                    )}
                  </div>
                  <IconChevronRight size={19} />
                </BaseClickable>
              );
            })}
          </div>
        </>
      )}
      <ActionButton onClick={back}>На кухню</ActionButton>
    </div>
  );
};

export default observer(Book);
