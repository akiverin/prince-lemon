import {
  action,
  computed,
  makeObservable,
  observable,
  reaction,
  type IReactionDisposer,
} from 'mobx';

import { NAMES, RECIPES } from 'entities/Recipe/model/catalog';
import {
  available,
  BASE,
  BONUS,
  COURSES,
  giftCourses,
  HINT_COST,
  includesCard,
  makeOffer,
  matches,
  pickRewards,
  productPool,
  recipeById,
  selectGuest,
  PACKS,
  type PackId,
  type Offer,
} from 'entities/Recipe/model/rules';
import {
  formatIngredient,
  mergeIngredients,
} from 'entities/Recipe/model/shopping';
import { type ProductId, type Recipe } from 'entities/Recipe/model/types';
import type { ILocalStore } from 'shared/interfaces/ILocalStore';

import { CLUES } from './clues';
import {
  initialGame,
  readGame,
  SAVE_KEY,
  type GameData,
  type Course,
  type LocationId,
} from './save';
import type { Tab, Dialog, BookTab } from './types';

type StoragePort = Pick<Storage, 'getItem' | 'setItem'>;
const toggle = <T>(values: T[], value: T): T[] =>
  values.includes(value)
    ? values.filter((item) => item !== value)
    : values.concat(value);

export class GameStore implements ILocalStore {
  data: GameData = initialGame();
  tab: Tab = 'kitchen';
  bookTab: BookTab = 'recipes';
  dialog: Dialog | null = null;

  animating = false;
  newSticker = -1;
  notice = '';
  saveProblem = '';
  private _unsubscribe?: IReactionDisposer;
  private _timer?: ReturnType<typeof setTimeout>;

  constructor() {
    makeObservable(this, {
      data: observable,
      tab: observable,
      bookTab: observable,
      dialog: observable.ref,

      animating: observable,
      setAnimating: action.bound,
      newSticker: observable,
      notice: observable,
      saveProblem: observable,
      score: computed,
      menu: computed,
      book: computed,
      pool: computed,
      recipes: computed,
      canUnlockCoast: computed,
      options: computed,
      freshOptions: computed,
      kitchenOptions: computed,
      kitchenCards: computed,
      guest: computed,
      mystery: computed,
      match: computed,
      preview: computed,
      offers: computed,
      rewards: computed,
      nextGiftIn: computed,
      chosenReward: computed,
      missing: computed,
      ingredients: computed,
      extras: computed,
      stamp: computed,
      stickers: computed,
      connect: action.bound,
      changeTab: action.bound,
      changeBook: action.bound,
      open: action.bound,
      close: action.bound,
      showRecipe: action.bound,
      selectPack: action.bound,
      unlockCoast: action.bound,
      buyHint: action.bound,
      openCard: action.bound,
      openPack: action.bound,
      start: action.bound,
      toggleCard: action.bound,
      clearSelected: action.bound,
      pick: action.bound,
      cook: action.bound,
      selectReward: action.bound,
      claim: action.bound,
      inspect: action.bound,
      purchase: action.bound,
      nextDay: action.bound,
      reset: action.bound,
      toggleSound: action.bound,
      toggleMusic: action.bound,
      toggleMotion: action.bound,
      setLocation: action.bound,
      toggleHome: action.bound,
      toggleBasic: action.bound,
      notify: action.bound,
      clearNotice: action.bound,
      saveFailed: action.bound,
    });
  }
  connect(getStorage: () => StoragePort = () => window.localStorage): void {
    this._unsubscribe?.();
    try {
      const storage = getStorage();

      try {
        this.data = readGame(storage);
      } catch {
        this.saveProblem =
          'Не удалось прочитать сохранение. Начали новую смену.';
      }
      // Observe only persistent game data. Reattach on mount (including StrictMode), dispose on page unmount.
      this._unsubscribe = reaction(
        () => JSON.stringify(this.data),
        (value) => {
          try {
            storage.setItem(SAVE_KEY, value);
          } catch {
            this.saveFailed();
          }
        },
      );
    } catch {
      this.saveFailed();
    }
  }
  saveFailed(): void {
    this.saveProblem =
      'Браузер запретил сохранение. Прогресс доступен до обновления страницы.';
  }
  destroy(): void {
    this._unsubscribe?.();
    clearTimeout(this._timer);
  }
  clearNotice(): void {
    this.notice = '';
  }
  notify(message: string): void {
    clearTimeout(this._timer);
    this.notice = message;
    this._timer = setTimeout(this.clearNotice, 2800);
  }
  setAnimating(value: boolean): void {
    this.animating = value;
  }
  changeTab(tab: Tab): void {
    this.tab = tab;
    this.close();
  }
  changeBook(tab: BookTab): void {
    this.bookTab = tab;
  }
  open(dialog: Dialog): void {
    if (
      dialog.kind === 'receipt' &&
      (!this.data.discovered.includes(dialog.recipe.id) ||
        !this.recipes.includes(dialog.recipe))
    ) {
      return;
    }
    this.dialog = dialog;
  }
  close(): void {
    this.dialog = null;
  }
  showRecipe(recipe: Recipe): void {
    this.open({ kind: 'receipt', recipe });
  }
  selectPack(pack: PackId): void {
    if (
      this.data.phase !== 'pack' ||
      pack === this.data.pack ||
      pack === 'coast'
    ) {
      return;
    }
    this.data.pack = pack;
    this.data.location = PACKS[pack].scene;
    this.data.opened = [];
  }
  get canUnlockCoast(): boolean {
    const { day, phase, coastUnlocked } = this.data;

    return (
      !this.animating &&
      !coastUnlocked &&
      (phase === 'menu' || (day > 1 && phase === 'kitchen'))
    );
  }
  unlockCoast(): void {
    if (!this.canUnlockCoast) {
      return;
    }
    this.data.coastUnlocked = true;
    this.data.owned.push(...PACKS.coast.cards);
    this.setLocation('coast');
  }
  openCard(id: ProductId): void {
    if (
      this.data.phase === 'pack' &&
      PACKS[this.data.pack].cards.includes(id) &&
      !this.data.opened.includes(id)
    ) {
      this.data.opened.push(id);
    }
  }
  openPack(): void {
    if (this.data.phase === 'pack') {
      this.data.opened = [...PACKS[this.data.pack].cards];
    }
  }
  start(): void {
    if (
      this.data.phase !== 'pack' ||
      this.data.opened.length !== PACKS[this.data.pack].cards.length
    ) {
      return;
    }
    this.data.owned = [...PACKS[this.data.pack].cards];
    this.data.phase = 'kitchen';
  }
  get score(): number {
    return this.data.menu.reduce((sum, row) => sum + row.score, 0);
  }
  get menu(): Recipe[] {
    return this.data.menu.map((entry) => recipeById(entry.id));
  }
  get pool(): readonly ProductId[] {
    const { day, pack, coastUnlocked } = this.data;

    return productPool(day, pack, coastUnlocked);
  }
  get recipes(): Recipe[] {
    const { pool } = this;

    return RECIPES.filter((r) =>
      r.ingredients.every(({ id }) => pool.includes(id)),
    );
  }
  get book(): Recipe[] {
    const pool = this.pool;
    const count = (r: Recipe): number =>
      r.ingredients.filter((i) => !this.data.home.includes(i.id)).length;
    const weight = (r: Recipe): number =>
      this.data.discovered.includes(r.id)
        ? 0
        : available(r, this.data.owned, this.data.levels)
          ? 1
          : r.ingredients.every((i) => pool.includes(i.id))
            ? 2
            : 3;

    return RECIPES.slice().sort(
      (a, b) => weight(a) - weight(b) || count(a) - count(b),
    );
  }
  get options(): Recipe[] {
    const { owned, levels } = this.data;

    return this.recipes.filter(
      (r) => available(r, owned, levels) && !this.menu.includes(r),
    );
  }
  get freshOptions(): Recipe[] {
    return this.options.filter((r) => !this.data.discovered.includes(r.id));
  }
  get kitchenOptions(): Recipe[] {
    // Repeat orders keep the shift playable even when there is nothing new to discover.
    return this.freshOptions.length ? this.freshOptions : this.options;
  }
  get kitchenCards(): ProductId[] {
    const { owned, selected, hintRecipeId } = this.data;
    const choices = this.kitchenOptions;
    // A paid order or a recipe picked from the book may use otherwise hidden cards.
    const pinned = hintRecipeId ? this.guest : undefined;

    return owned.filter(
      (id) =>
        selected.includes(id) ||
        (pinned && includesCard(pinned, id)) ||
        choices.some((r) => includesCard(r, id)),
    );
  }
  get guest(): Recipe | undefined {
    // A shop purchase or a new kitchen must not change the order after a paid hint.
    if (this.data.hintRecipeId) {
      return this.options.find((r) => r.id === this.data.hintRecipeId);
    }

    return selectGuest(
      this.kitchenOptions,
      this.data.day,
      this.menu.length,
      this.data.pack,
    );
  }
  buyHint(): void {
    const { data, guest } = this;

    if (
      data.phase !== 'kitchen' ||
      !guest ||
      data.hintRecipeId ||
      data.balance < HINT_COST ||
      !CLUES[guest.id]
    ) {
      return;
    }
    data.balance -= HINT_COST;
    data.hintRecipeId = guest.id;
    data.hint = CLUES[guest.id];
  }
  get mystery(): boolean {
    return this.data.day > 1 && !this.menu.length && !!this.guest?.riddle;
  }
  get match(): Recipe | undefined {
    return this.recipes.find((r) => matches(r, this.data.selected));
  }
  get preview(): Course | null {
    const recipe = this.match;

    if (
      this.data.phase !== 'kitchen' ||
      !recipe ||
      !this.options.includes(recipe)
    ) {
      return null;
    }
    const matched = this.mystery
      ? recipe === this.guest
      : recipe.category === this.guest?.category;
    const bonus = !this.data.discovered.includes(recipe.id)
      ? 'new'
      : this.data.levels.some((id) => includesCard(recipe, id))
        ? 'skill'
        : 'none';

    return {
      id: recipe.id,
      matched,
      bonus,
      score: BASE + (matched ? BONUS : 0) + (bonus === 'none' ? 0 : BONUS),
    };
  }
  clearSelected(): void {
    if (this.data.phase === 'kitchen' && !this.animating) {
      this.data.selected = [];
    }
  }
  toggleCard(id: ProductId): void {
    const { phase, selected } = this.data;

    if (phase !== 'kitchen' || !this.kitchenCards.includes(id)) {
      return;
    }
    if (selected.length >= 3 && !selected.includes(id)) {
      this.notify('Сними одну карту, чтобы добавить другую');

      return;
    }
    this.data.selected = toggle(selected, id);
  }
  pick(recipe: Recipe): void {
    if (
      this.data.phase !== 'kitchen' ||
      !this.data.discovered.includes(recipe.id) ||
      !this.options.includes(recipe)
    ) {
      return;
    }
    this.data.selected = recipe.ingredients.map((i) => i.id);
    this.changeTab('kitchen');
  }
  cook(): void {
    const course = this.preview;

    if (!course) {
      return;
    }
    const { data } = this;

    const before = this.stickers;

    if (course.matched && this.mystery && !data.covers.includes(course.id)) {
      data.covers.push(course.id);
    }
    if (course.bonus === 'new') {
      data.discovered.push(course.id);
    }
    data.menu.push(course);
    data.balance += course.score;
    data.hint = '';
    data.hintRecipeId = null;
    data.phase = 'reward';
    data.selected = [];
    data.rewardId = null;
    data.giftPending = giftCourses(data.day).includes(data.menu.length)
      ? this.offers.some((o) => o.kind === 'card')
      : data.menu.length < COURSES && this.needsGift();
    if (data.menu.length === COURSES) {
      data.best = Math.max(data.best, this.score);
      data.perfect ||= data.menu.every((c) => c.matched);
    }
    this.newSticker = this.stickers.findIndex(
      (item, i) => item.won && !before[i].won,
    );
  }
  get offers(): Offer[] {
    const { levels, owned, menu } = this.data;
    const served = menu.map((r) => r.id);
    const { recipes } = this;

    return this.pool
      .filter(
        (id) =>
          !levels.includes(id) &&
          (owned.includes(id) || !PACKS[this.data.pack].cards.includes(id)),
      )
      .map((id) => makeOffer(id, owned, levels, served, recipes))
      .filter((offer) => offer !== undefined);
  }
  private needsGift(): boolean {
    if (this.freshOptions.length) {
      return false;
    }
    // A guaranteed way forward takes priority over the normal gift schedule.
    const ready = this.offers.filter((o) => !o.missing.length);

    return (
      !this.options.length ||
      (ready.some((o) => o.kind === 'card') &&
        !ready.some((o) => o.price <= this.data.balance))
    );
  }
  get nextGiftIn(): number | null {
    const pending = this.chosenReward?.id;

    if (!this.offers.some((o) => o.kind === 'card' && o.id !== pending)) {
      return null;
    }
    const served = this.data.menu.length;
    const next = giftCourses(this.data.day).find((course) => course > served);

    return (next ?? COURSES + giftCourses(this.data.day + 1)[0]) - served;
  }
  get rewards(): Offer[] {
    if (this.data.phase !== 'reward' || !this.data.giftPending) {
      return [];
    }

    return pickRewards(
      this.offers,
      this.menu.length,
      this.options.length > 0 || this.menu.length === COURSES,
      this.data.day,
      this.data.pack,
    );
  }
  get chosenReward(): Offer | undefined {
    return (
      this.rewards.find((r) => r.id === this.data.rewardId) ?? this.rewards[0]
    );
  }
  selectReward(id: ProductId): void {
    if (this.rewards.some((r) => r.id === id)) {
      this.data.rewardId = id;
    }
  }
  claim(): void {
    if (this.data.phase !== 'reward') {
      return;
    }
    const reward = this.chosenReward;

    if (reward) {
      this.data.owned.push(reward.id);
    }
    this.data.rewardId = null;
    this.data.giftPending = false;
    this.newSticker = -1;
    this.data.phase = this.menu.length === COURSES ? 'menu' : 'kitchen';
  }
  canBuy(offer: Offer): boolean {
    const latest = this.offers.find(
      (item) => item.id === offer.id && item.kind === offer.kind,
    );

    return (
      !!latest &&
      this.data.phase === 'kitchen' &&
      latest.price <= this.data.balance &&
      (latest.kind === 'card' || !latest.missing.length)
    );
  }
  inspect(offer: Offer): void {
    this.open({ kind: 'purchase', offer });
  }
  purchase(): void {
    if (this.dialog?.kind !== 'purchase') {
      return;
    }
    const { offer } = this.dialog;
    const item = this.offers.find(
      (o) => o.id === offer.id && o.kind === offer.kind,
    );

    if (!item || !this.canBuy(item)) {
      return;
    }
    this.newSticker =
      item.kind === 'upgrade' && !this.data.levels.length ? 1 : -1;
    this.data.balance -= item.price;
    if (item.kind === 'card') {
      this.data.owned.push(item.id);
    } else {
      this.data.levels.push(item.id);
    }
    this.changeTab('kitchen');
    this.notify(
      item.kind === 'card'
        ? NAMES[item.id] +
            (this.kitchenCards.includes(item.id)
              ? ' — новая карта!'
              : ' в запасе. Нужны ещё карты.')
        : NAMES[item.id] +
            ' теперь II уровня!' +
            (this.newSticker === 1 ? ' На холодильнике новая наклейка.' : ''),
    );
  }
  nextDay(): void {
    if (this.data.phase !== 'menu') {
      return;
    }
    this.data.day += 1;
    this.data.menu = [];
    this.data.phase = 'kitchen';
    if (this.data.day === 2 && this.data.pack === 'coast') {
      // A save from a legacy seaside start still needs its Russian starter cards.
      this.data.owned.push(...PACKS.russian.cards);
    }
    this.changeTab('kitchen');
  }
  get stickers() {
    return [
      {
        id: PACKS[this.data.pack].dish,
        title: this.data.pack === 'coast' ? 'Первый боул' : 'Первая стопка',
        info: 'Приготовь ' + PACKS[this.data.pack].title,
        won: this.data.discovered.includes(PACKS[this.data.pack].dish),
      },
      {
        id: 'lemon',
        title: 'Второй уровень',
        info: 'Улучши любую карту',
        won: !!this.data.levels.length,
      },
      {
        id: 'slice',
        title: 'Точно в цель',
        info: 'Выполни три пожелания за смену',
        won: this.data.perfect,
      },
      {
        id: 'bigSalad',
        title: 'Книга собрана',
        info: 'Открой все ' + RECIPES.length + ' рецепта',
        won: this.data.discovered.length === RECIPES.length,
      },
    ];
  }
  get stamp(): boolean {
    return ['bigSalad', 'cream'].every((id) =>
      this.data.menu.some((c) => c.id === id),
    );
  }
  get ingredients() {
    return mergeIngredients(this.menu);
  }
  get extras(): string[] {
    return [...new Set(this.menu.flatMap((r) => r.extras))];
  }
  get missing(): string[] {
    return [
      ...this.ingredients
        .filter((i) => !this.data.home.includes(i.id))
        .map(formatIngredient),
      ...this.extras.filter((extra) => !this.data.basics.includes(extra)),
    ];
  }
  toggleHome(id: ProductId): void {
    this.data.home = toggle(this.data.home, id);
  }
  toggleBasic(item: string): void {
    this.data.basics = toggle(this.data.basics, item);
  }
  toggleSound(): void {
    this.data.sound = !this.data.sound;
  }
  toggleMusic(): void {
    this.data.music = !this.data.music;
  }
  toggleMotion(): void {
    this.data.motion = !this.data.motion;
  }
  setLocation(id: LocationId): void {
    if (id === 'coast' && !this.data.coastUnlocked) {
      return;
    }
    this.data.location = id;
    this.close();
  }
  reset(): void {
    if (this.dialog?.kind !== 'reset') {
      return;
    }
    const { motion, sound, music, home, basics } = this.data;

    this.newSticker = -1;
    this.data = { ...initialGame(), motion, sound, music, home, basics };
    this.bookTab = 'recipes';
    this.changeTab('kitchen');
    this.clearNotice();
  }
}
