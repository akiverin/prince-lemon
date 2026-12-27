import { runInAction } from 'mobx';
import { expect, it } from 'vitest';

import { GameStore } from 'contexts/game/model/GameStore';
import { CLUES } from 'contexts/game/model/GameStore/clues';
import {
  initialGame,
  readGame,
  SAVE_KEY,
} from 'contexts/game/model/GameStore/save';
import { NAMES, RECIPES } from 'entities/Recipe/model/catalog';
import {
  COST,
  HINT_COST,
  isCoastal,
  PACKS,
  recipeById,
  STARTERS,
} from 'entities/Recipe/model/rules';
import { type ProductId, PRODUCT_IDS } from 'entities/Recipe/model/types';

const start = (): GameStore => {
  const game = new GameStore();

  game.openPack();
  game.start();

  return game;
};

const fromSave = (save: unknown): GameStore => {
  const game = new GameStore();

  game.connect(() => ({
    getItem: () => JSON.stringify(save),
    setItem: () => undefined,
  }));
  expect(game.saveProblem).toBe('');

  return game;
};

const legacyCoastStart = (): GameStore =>
  fromSave({
    ...initialGame(),
    phase: 'kitchen',
    location: 'coast',
    pack: 'coast',
    owned: PACKS.coast.cards,
    opened: PACKS.coast.cards,
    coastUnlocked: undefined,
    music: undefined,
  });

const select = (game: GameStore, recipe: string): void => {
  for (const { id } of recipeById(recipe).ingredients) {
    game.toggleCard(id);
  }
};

const serve = (game: GameStore, recipe: string, card?: ProductId): void => {
  select(game, recipe);
  expect(game.preview?.score).toBe(100);
  game.cook();
  game.cook();
  if (card) {
    expect(game.rewards.map((r) => r.id)).toContain(card);
    game.selectReward(card);
  } else {
    expect(game.rewards).toEqual([]);
  }
  game.claim();
  game.claim();
};
const purchase = (game: GameStore, id: ProductId): void => {
  const offer = game.offers.find((item) => item.id === id);

  if (!offer) {
    throw new Error('Нет предложения ' + id);
  }
  game.inspect(offer);
  game.purchase();
  game.purchase();
};

it('в старой партии у моря с купленным томатом можно собрать печать и 300 очков', () => {
  const old = legacyCoastStart();

  serve(old, 'bowl', 'lemon');
  const game = fromSave({
    ...old.data,
    owned: [...old.data.owned, 'tom'],
    balance: 40,
  });

  old.destroy();
  expect(game.data.balance).toBe(40);
  expect(game.guest?.category).toBe('Салат');
  serve(game, 'bigSalad', 'yog');
  purchase(game, 'lemon');
  expect(game.guest?.id).toBe('cream');
  serve(game, 'cream');
  expect(game.data.phase).toBe('menu');
  expect(game.data.balance).toBe(240 - COST.upgrade);
  expect(game.score).toBe(300);
  expect(game.stamp).toBe(true);
  expect(game.data.owned).toHaveLength(6);
  expect(game.missing).toContain('1 лимон');
  game.toggleHome('lemon');
  expect(game.missing).not.toContain('1 лимон');
  game.nextDay();
  expect(game.data.owned).toContain('lemon');
  expect(game.data.home).toContain('lemon');
  expect(game.mystery).toBe(true);
  expect(game.guest?.id).toBe('tzatziki');
  select(game, 'tzatziki');
  game.cook();
  expect(game.data.covers).toEqual(['tzatziki']);
  game.destroy();
});

it('блины, сырники и шарлотка приносят три наклейки после улучшения творога', () => {
  const game = start();

  serve(game, 'blini', 'curd');
  purchase(game, 'curd');
  expect(game.options.map((r) => r.id)).toContain('vatrushka');
  serve(game, 'syrniki', 'apple');
  serve(game, 'charlotte');
  expect(game.data.balance).toBe(300 - COST.upgrade);
  expect(game.data.owned).toHaveLength(5);
  expect(game.stickers.filter((s) => s.won)).toHaveLength(3);
  expect(game.missing).toContain('3 яйца');
  game.destroy();
});

it('нельзя тратить сверх баланса, повторять рецепт или улучшать без пары', () => {
  const game = legacyCoastStart();

  purchase(game, 'lemon');
  expect(game.data.balance).toBe(0);
  expect(game.data.owned).not.toContain('lemon');
  serve(game, 'bowl', 'lemon');
  purchase(game, 'lemon');
  expect(game.data.balance).toBe(100);
  expect(game.data.levels).toEqual([]);
  for (const id of game.data.owned.slice(0, 3)) {
    game.toggleCard(id);
  }
  game.cook();
  expect(game.data.menu).toHaveLength(1);
  expect(game.preview).toBeNull();
  game.destroy();
});

const verifyPaths = (game: GameStore): number => {
  if (game.data.phase === 'menu') {
    expect(game.menu).toHaveLength(3);

    return 1;
  }
  expect(game.guest).toBeDefined();
  let paths = 0;

  for (const recipe of game.options) {
    const snapshot = JSON.stringify(game.data);

    select(game, recipe.id);
    game.cook();
    expect(game.data.phase).toBe('reward');
    const rewardState = JSON.stringify(game.data);

    if (!game.chosenReward) {
      game.claim();
      paths += verifyPaths(game);
    }
    for (const { id } of game.rewards) {
      game.selectReward(id);
      game.claim();
      paths += verifyPaths(game);
      runInAction(() => {
        game.data = readGame({ getItem: () => rewardState });
      });
    }
    runInAction(() => {
      game.data = readGame({ getItem: () => snapshot });
    });
  }
  expect(paths).toBeGreaterThan(0);

  return paths;
};

it('из любой бесплатной развилки первой смены можно дойти до меню', () => {
  const game = start();

  expect(verifyPaths(game)).toBeGreaterThanOrEqual(8);
  game.destroy();
});

it('при полной коллекции готовка работает без карт в награде и не складывает бонусы', () => {
  const game = start();

  runInAction(() => {
    game.data.day = 6;
    game.data.coastUnlocked = true;
    game.data.owned = [...PRODUCT_IDS];
    game.data.levels = [...PRODUCT_IDS];
    game.data.discovered = RECIPES.map((r) => r.id);
  });
  expect(game.offers).toEqual([]);
  expect(game.nextGiftIn).toBeNull();
  expect(game.options).toHaveLength(54);
  for (let i = 0; i < 3; i++) {
    const guest = game.guest;

    if (!guest) {
      throw new Error('Нет заказа');
    }
    game.pick(guest);
    expect(game.preview?.bonus).toBe('skill');
    game.cook();
    expect(game.chosenReward).toBeUndefined();
    game.claim();
  }
  expect(game.score).toBe(300);
  expect(game.data.phase).toBe('menu');
  game.destroy();
});

it('сохранение переживает повторное подключение и не выдаёт награду дважды', () => {
  let value: string | null = null;
  const storage = {
    getItem: () => value,
    setItem: (_key: string, v: string) => {
      value = v;
    },
  };
  const game = new GameStore();

  game.connect(() => storage);
  game.destroy();
  game.connect(() => storage);
  game.openPack();
  game.start();
  select(game, 'blini');
  game.cook();
  game.selectReward('apple');
  game.destroy();
  const restored = new GameStore();

  restored.connect(() => storage);
  expect(restored.data.phase).toBe('reward');
  restored.claim();
  restored.claim();
  expect(restored.data.owned).toHaveLength(4);
  expect(restored.data.owned).toContain('apple');
  expect(restored.data.balance).toBe(100);
  restored.destroy();
  const before = value;

  restored.toggleMotion();
  expect(value).toBe(before);
});

it('невалидное сохранение или блокировка хранилища не мешают новой игре', () => {
  const game = new GameStore();

  game.connect(() => ({
    getItem: () => JSON.stringify({ ...initialGame(), phase: 'kitchen' }),
    setItem: () => {
      throw new Error();
    },
  }));
  expect(game.data.phase).toBe('pack');
  expect(game.saveProblem).toBeTruthy();
  game.openPack();
  game.start();
  expect(game.guest?.id).toBe('blini');
  game.destroy();
});

it.each([1, 7])(
  'открыв «У моря» в конце смены %i, можно собрать 54 рецепта и 24 улучшения',
  (unlockDay) => {
    const game = start();

    for (let day = 1; day <= 24; day++) {
      for (let slot = 0; slot < 3; slot++) {
        const upgrade = game.offers.find(
          (offer) => offer.kind === 'upgrade' && game.canBuy(offer),
        );

        if (upgrade) {
          purchase(game, upgrade.id);
        }
        const next =
          game.options.find((r) => !game.data.discovered.includes(r.id)) ??
          game.guest;

        if (!next) {
          throw new Error('Нет блюда на ходу ' + slot + ' смены ' + day);
        }
        select(game, next.id);
        game.cook();
        game.claim();
        expect(game.data.balance).toBeGreaterThanOrEqual(0);
      }
      expect(game.data.phase).toBe('menu');
      if (!game.data.coastUnlocked) {
        expect(game.menu.some(isCoastal)).toBe(false);
        expect(
          game.offers.flatMap((offer) => offer.recipes).some(isCoastal),
        ).toBe(false);
      }
      if (day === unlockDay) {
        game.unlockCoast();
        expect(
          readGame({ getItem: () => JSON.stringify(game.data) }).coastUnlocked,
        ).toBe(true);
      }
      game.nextDay();
    }
    expect(game.data.discovered).toHaveLength(RECIPES.length);
    expect(game.data.levels).toHaveLength(PRODUCT_IDS.length);
    expect(game.data.owned).toHaveLength(PRODUCT_IDS.length);
    game.destroy();
  },
);

it('подсказка не раскрывает состав, оплачивается один раз и следует за заказом', () => {
  const game = start();

  for (const r of RECIPES) {
    const clue = CLUES[r.id].toLowerCase();

    expect(clue).toBeTruthy();
    expect(clue).not.toContain(r.name.toLowerCase());
    for (const { id } of r.ingredients) {
      expect(clue).not.toContain(NAMES[id].toLowerCase());
    }
  }
  game.buyHint();
  expect(game.data.hint).toBe('');
  expect(game.data.balance).toBe(0);
  serve(game, 'blini', 'curd');
  game.toggleCard('flour');
  game.buyHint();
  game.buyHint();
  expect(game.data.balance).toBe(100 - HINT_COST);
  expect(game.data.selected).toEqual(['flour']);
  expect(game.data.hint).toBe(CLUES.syrniki);

  const restored = fromSave(game.data);

  game.destroy();
  restored.buyHint();
  expect(restored.data.balance).toBe(100 - HINT_COST);
  expect(restored.data.hint).toBe(CLUES.syrniki);
  purchase(restored, 'apple');
  expect(restored.data.owned).not.toContain('apple');
  expect(restored.guest?.id).toBe('syrniki');
  restored.toggleCard('curd');
  restored.toggleCard('egg');
  restored.cook();
  restored.buyHint();
  expect(restored.data.hint).toBe('');
  expect(restored.data.balance).toBe(200 - HINT_COST);
  expect(restored.score).toBe(200);
  restored.claim();
  restored.buyHint();
  const promised = restored.guest;

  purchase(restored, 'mince');
  expect(restored.data.owned).toContain('mince');
  expect(restored.guest).toBe(promised);
  expect(restored.data.balance).toBe(200 - 2 * HINT_COST - COST.card);
  expect(restored.data.hint).toBeTruthy();
  restored.destroy();
});

it('нельзя раскрыть рецепт и автоматически выбрать его карты до первой готовки', () => {
  const game = start();
  const dish = recipeById('blini');

  game.showRecipe(dish);
  expect(game.dialog).toBeNull();
  game.open({ kind: 'receipt', recipe: dish });
  expect(game.dialog).toBeNull();
  game.pick(dish);
  expect(game.data.selected).toEqual([]);
  serve(game, 'blini', 'curd');
  game.showRecipe(dish);
  expect(game.dialog?.kind).toBe('receipt');
  game.destroy();
});

it('отложенное открытие «У моря» требует подтверждения даже после перезагрузки', () => {
  const game = new GameStore();

  game.selectPack('coast');
  game.openCard('rice');
  expect(game.data.opened).toEqual([]);
  game.openPack();
  game.start();
  game.unlockCoast();
  game.setLocation('coast');
  expect(game.data.location).toBe('garden');
  expect(game.data.owned).toEqual(PACKS.russian.cards);
  expect(game.pool).toHaveLength(16);
  expect(game.recipes).toHaveLength(28);
  expect(game.canUnlockCoast).toBe(false);
  for (const name of ['blini', 'syrniki', 'charlotte']) {
    select(game, name);
    game.cook();
    expect(
      game.rewards.flatMap((reward) => reward.recipes).some(isCoastal),
    ).toBe(false);
    game.claim();
  }
  expect(game.canUnlockCoast).toBe(true);
  game.nextDay();
  expect(game.data.coastUnlocked).toBe(false);
  expect(game.data.location).not.toBe('coast');

  const restored = fromSave(game.data);

  game.destroy();
  expect(restored.data.coastUnlocked).toBe(false);
  restored.setLocation('coast');
  expect(restored.data.location).not.toBe('coast');
  select(restored, 'bowl');
  expect(restored.data.selected).toEqual([]);
  expect(restored.preview).toBeNull();
  const balance = restored.data.balance;

  restored.unlockCoast();
  restored.unlockCoast();
  expect(restored.data.balance).toBe(balance);
  expect(
    restored.data.owned.filter((id) => STARTERS.includes(id)),
  ).toHaveLength(6);
  expect(restored.data.location).toBe('coast');
  expect(restored.canUnlockCoast).toBe(false);
  select(restored, 'bowl');
  expect(restored.preview?.id).toBe('bowl');
  const unlocked = fromSave(restored.data);

  restored.destroy();
  expect(unlocked.preview?.id).toBe('bowl');
  unlocked.toggleMusic();
  unlocked.open({ kind: 'reset' });
  unlocked.reset();
  expect(unlocked.data.music).toBe(false);
  expect(unlocked.data.coastUnlocked).toBe(false);
  expect(unlocked.data.owned).toEqual([]);
  unlocked.destroy();
});

it('миграция сохраняет морские блюда старой второй смены, но не стартовый выбор', () => {
  const old = { ...initialGame(), coastUnlocked: undefined, location: 'coast' };
  const atPack = fromSave({ ...old, pack: 'coast', opened: ['peas'] });

  expect(atPack.data.pack).toBe('russian');
  expect(atPack.data.location).toBe('garden');
  expect(atPack.data.coastUnlocked).toBe(false);
  atPack.destroy();

  const later = fromSave({
    ...old,
    day: 2,
    phase: 'kitchen',
    owned: STARTERS,
    discovered: ['bowl'],
  });

  expect(later.data.coastUnlocked).toBe(true);
  later.pick(recipeById('bowl'));
  expect(later.preview?.id).toBe('bowl');
  later.destroy();
});

it('переносит баланс в новое сохранение и дальше использует только его', () => {
  const old = start();

  select(old, 'blini');
  old.cook();
  old.claim();
  const files = new Map([['half-a-lemon.game.v1', JSON.stringify(old.data)]]);
  const storage = {
    getItem: (key: string) => files.get(key) ?? null,
    setItem: (key: string, v: string) => files.set(key, v),
  };
  const game = new GameStore();

  game.connect(() => storage);
  expect(game.data.balance).toBe(100);
  game.buyHint();
  expect(files.has(SAVE_KEY)).toBe(true);
  game.destroy();
  old.destroy();
  expect(readGame(storage).balance).toBe(100 - HINT_COST);
});

it('карты для новых блюд возвращаются при улучшении или открытии другой кухни', () => {
  const game = fromSave({
    ...initialGame(),
    day: 2,
    phase: 'kitchen',
    balance: COST.upgrade,
    owned: ['flour', 'milk', 'egg', 'curd', 'beet'],
    discovered: ['blini', 'syrniki', 'zapekanka'],
  });

  expect(game.kitchenCards).toEqual(['milk', 'egg']);
  expect(game.guest?.id).toBe('omelet');
  game.toggleCard('curd');
  expect(game.data.selected).toEqual([]);
  game.pick(recipeById('syrniki'));
  expect(game.preview?.id).toBe('syrniki');
  expect(game.kitchenCards).toContain('curd');
  const restored = fromSave(game.data);

  game.destroy();
  restored.toggleCard('curd');
  expect(restored.kitchenCards).not.toContain('curd');
  expect(restored.kitchenCards).toContain('flour');
  restored.toggleCard('flour');
  restored.toggleCard('egg');
  expect(restored.kitchenCards).toEqual(['milk', 'egg']);
  purchase(restored, 'curd');
  expect(restored.kitchenCards).toEqual(['flour', 'milk', 'egg', 'curd']);
  expect(restored.data.owned).toContain('beet');
  restored.unlockCoast();
  expect(restored.kitchenCards).toContain('beet');
  restored.destroy();
});

it('оплаченный повторный заказ остаётся на столе при появлении новых блюд', () => {
  const game = fromSave({
    ...initialGame(),
    day: 2,
    phase: 'kitchen',
    balance: COST.card + HINT_COST,
    owned: ['flour', 'milk', 'egg', 'curd'],
    discovered: ['blini', 'syrniki', 'zapekanka', 'omelet'],
  });

  expect(game.freshOptions).toEqual([]);
  expect(game.kitchenCards).toEqual(game.data.owned);
  game.buyHint();
  const order = game.guest;

  expect(order?.id).toBe('omelet');
  purchase(game, 'mince');
  expect(game.freshOptions.map((r) => r.id)).toEqual(['pelmeni']);
  expect(game.guest).toBe(order);
  const restored = fromSave(game.data);

  game.destroy();
  expect(restored.kitchenCards).toEqual(['flour', 'milk', 'egg', 'mince']);
  select(restored, 'omelet');
  expect(restored.preview?.matched).toBe(true);
  restored.cook();
  restored.claim();
  expect(restored.kitchenCards).toEqual(['flour', 'mince']);
  restored.destroy();
});

it('первые два блюда дают подарок, затем карта за смену и очки за каждое блюдо', () => {
  const game = start();

  serve(game, 'blini', 'curd');
  serve(game, 'syrniki', 'apple');
  select(game, 'charlotte');
  game.cook();
  expect(game.nextGiftIn).toBe(3);
  const fresh = fromSave(game.data);
  const old = fromSave({
    ...game.data,
    giftPending: undefined,
    rewardId: 'mince',
  });

  game.destroy();
  expect(old.chosenReward?.id).toBe('mince');
  old.claim();
  expect(old.data.owned).toContain('mince');
  old.destroy();
  expect(fresh.chosenReward).toBeUndefined();
  fresh.selectReward('mince');
  fresh.claim();
  expect(fresh.data.owned).toHaveLength(5);
  fresh.unlockCoast();
  fresh.nextDay();
  for (const remaining of [2, 1, 3]) {
    const guest = fresh.guest;

    if (!guest) {
      throw new Error('Нет заказа');
    }
    select(fresh, guest.id);
    fresh.cook();
    expect(fresh.nextGiftIn).toBe(remaining);
    expect(!!fresh.chosenReward).toBe(remaining === 3);
    fresh.claim();
  }
  expect(fresh.data.balance).toBe(600);
  expect(fresh.data.owned).toHaveLength(9);
  fresh.destroy();
});

it.each([0, COST.card - 100])(
  'при исчерпании новых рецептов учитывается баланс после готовки, старт %i',
  (balance) => {
    const game = fromSave({
      ...initialGame(),
      day: 2,
      phase: 'kitchen',
      owned: PACKS.russian.cards,
      discovered: ['blini'],
      balance,
    });

    select(game, 'omelet');
    game.cook();
    expect(game.data.balance).toBe(balance + 100);
    if (game.data.balance < COST.card) {
      expect(game.chosenReward?.missing).toEqual([]);
    } else {
      expect(game.chosenReward).toBeUndefined();
    }
    game.claim();
    if (game.data.balance < COST.card) {
      expect(game.freshOptions.length).toBeGreaterThan(0);
    } else {
      expect(game.kitchenCards).toEqual(PACKS.russian.cards);
      purchase(game, 'mince');
      expect(game.kitchenCards).toEqual(['flour', 'mince']);
    }
    game.destroy();
  },
);
