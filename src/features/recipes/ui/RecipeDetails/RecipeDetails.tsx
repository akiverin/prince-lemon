import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { NAMES } from 'entities/Recipe/model/catalog';
import {
  recipeSteps,
  recipeNote,
  servingAmount,
} from 'entities/Recipe/model/notes';
import type { Recipe } from 'entities/Recipe/model/types';
import NoteActions from 'entities/Recipe/ui/NoteActions';
import ServingPicker from 'entities/Recipe/ui/ServingPicker';
import CardViewer from 'features/collection/ui/CardViewer';
import ActionButton from 'shared/ui/ActionButton';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconExternalLink from 'shared/ui/icons/IconExternalLink';

import s from './RecipeDetails.module.scss';

const RecipeDetails: React.FC<{ recipe: Recipe }> = ({ recipe }) => {
  const store = useGameStore();
  const { data } = store;
  const [servings, setServings] = React.useState(1);
  const fill = React.useCallback(() => store.pick(recipe), [store, recipe]);

  if (!data.discovered.includes(recipe.id) || !store.recipes.includes(recipe)) {
    return null;
  }

  const ready = store.options.includes(recipe) && data.phase === 'kitchen';
  const missing = recipe.ingredients
    .filter((i) => !data.owned.includes(i.id))
    .map((i) => NAMES[i.id]);
  const level = recipe.upgrade && !data.levels.includes(recipe.upgrade);
  const note = recipeNote(recipe, servings);

  return (
    <div className={s.root}>
      <CardViewer art dish={recipe.id} />
      <ServingPicker servings={servings} onChange={setServings} />
      <ul className={s.root__portions} aria-label="Ингредиенты">
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient.id}>
            <Art name={ingredient.id} />
            {servingAmount(ingredient, servings)}
          </li>
        ))}
      </ul>
      {!!recipe.extras.length && (
        <p className={s.root__extras}>
          Ещё {recipe.extras.length === 1 ? 'понадобится' : 'понадобятся'}{' '}
          {recipe.extras.join(', ')}.
        </p>
      )}
      <ol className={s.root__steps}>
        {recipeSteps(recipe, servings).map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <BaseClickable href={recipe.source.url} className={s.root__reference}>
        Другой вариант · {recipe.source.publisher}
        <IconExternalLink size={16} aria-hidden />
      </BaseClickable>
      <NoteActions note={note} key={note.text} />
      {level && recipe.upgrade && (
        <b>Нужна карта «{NAMES[recipe.upgrade]} II»</b>
      )}
      {!!missing.length && <p>Нужны карты {missing.join(', ')}.</p>}
      {store.menu.includes(recipe) && <strong>Уже в меню</strong>}
      {ready && <ActionButton onClick={fill}>Собрать на кухне</ActionButton>}
    </div>
  );
};

export default observer(RecipeDetails);
