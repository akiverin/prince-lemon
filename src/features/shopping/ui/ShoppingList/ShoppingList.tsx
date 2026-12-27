import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { servingAmount, shoppingNote } from 'entities/Recipe/model/notes';
import NoteActions from 'entities/Recipe/ui/NoteActions';
import ServingPicker from 'entities/Recipe/ui/ServingPicker';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconCheck from 'shared/ui/icons/IconCheck';

import s from './ShoppingList.module.scss';

const ShoppingList: React.FC = () => {
  const store = useGameStore();
  const { data, menu } = store;
  const [servings, setServings] = React.useState(1);
  const [withRecipes, setWithRecipes] = React.useState(false);

  if (
    data.phase !== 'menu' ||
    menu.some(
      (r) => !data.discovered.includes(r.id) || !store.recipes.includes(r),
    )
  ) {
    return null;
  }

  const missing = [
    ...store.ingredients
      .filter((i) => !data.home.includes(i.id))
      .map((i) => servingAmount(i, servings)),
    ...store.extras.filter((item) => !data.basics.includes(item)),
  ];
  const note = shoppingNote({
    day: data.day,
    servings,
    missing,
    recipes: withRecipes ? menu : [],
  });

  return (
    <div className={s.root}>
      <div className={s.root__mode} role="group" aria-label="Что сохранить">
        <BaseClickable
          value={false}
          aria-pressed={!withRecipes}
          onClickWithValue={setWithRecipes}
        >
          Покупки
        </BaseClickable>
        <BaseClickable
          value={true}
          aria-pressed={withRecipes}
          onClickWithValue={setWithRecipes}
        >
          Вся смена
        </BaseClickable>
      </div>
      <ServingPicker servings={servings} onChange={setServings} />
      {withRecipes ? (
        <div className={s.root__menu}>
          {menu.map((recipe) => (
            <div key={recipe.id}>
              <Art name={recipe.id} />
              <strong>{recipe.name}</strong>
            </div>
          ))}
          <p>
            {missing.length ? 'Вместе со списком покупок' : 'Всё есть дома!'}
          </p>
        </div>
      ) : (
        <>
          <p>Вычеркни то, что есть дома.</p>
          {store.ingredients.map((i) => (
            <BaseClickable
              key={i.id}
              value={i.id}
              aria-pressed={data.home.includes(i.id)}
              onClickWithValue={store.toggleHome}
            >
              <span>{data.home.includes(i.id) && <IconCheck size={18} />}</span>
              <Art name={i.id} />
              {servingAmount(i, servings)}
            </BaseClickable>
          ))}
          <div className={s.root__extras}>
            {store.extras.map((item) => (
              <BaseClickable
                key={item}
                value={item}
                aria-pressed={data.basics.includes(item)}
                onClickWithValue={store.toggleBasic}
              >
                {item}
              </BaseClickable>
            ))}
          </div>
        </>
      )}
      {withRecipes || missing.length > 0 ? (
        <NoteActions key={note.text} note={note} />
      ) : (
        <b>Всё есть дома!</b>
      )}
    </div>
  );
};

export default observer(ShoppingList);
