import { NAMES, RECIPES } from 'entities/Recipe/model/catalog';
import { RUSSIAN } from 'entities/Recipe/model/russian';
import {
  recipeNote,
  recipeSteps,
  servingAmount,
  formatServings,
} from 'entities/Recipe/model/notes';
import { orbit } from 'features/collection/ui/Turntable/orbit';
import type { Recipe } from 'entities/Recipe/model/types';

const $ = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error('В шаблоне книги нет элемента #' + id);
  return element;
};

const control = <T extends HTMLElement>(id: string, type: new () => T): T => {
  const element = $(id);
  if (!(element instanceof type))
    throw new Error('Неверный тип элемента #' + id);
  return element;
};
const button = (id: string): HTMLButtonElement =>
  control(id, HTMLButtonElement);

const icon = (name: string) =>
  '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const food = (id: string) =>
  '<svg class="food" viewBox="0 0 100 100" aria-hidden="true"><use href="#' +
  id +
  '" width="100%" height="100%"/></svg>';
const safe = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const accent = [
  '#ffe387',
  '#dce9ff',
  '#fedbc6',
  '#daedbb',
  '#ffdfb2',
  '#efe4ff',
];
const russian = new Set(RUSSIAN.map((x) => x.id));
const all: Recipe[] = [
  ...RUSSIAN,
  ...RECIPES.filter((x) => !russian.has(x.id)),
];
const key = 'prince-lemon.cookbook.v1';
const book = document.querySelector('.book');
if (!book) throw new Error('В шаблоне нет обложки книги');
const mobile = matchMedia('(max-width:880px)');
const manual = control('manual', HTMLDialogElement);
const manualText = control('manualText', HTMLTextAreaElement);
const q = control('search', HTMLInputElement),
  cat = control('category', HTMLSelectElement),
  results = $('results'),
  detail = $('detail');
const find = (id: string): Recipe | undefined => all.find((x) => x.id === id);
const normalize = (t: string) => t.toLowerCase().replace(/ё/g, 'е').trim();
const label = (r: Recipe) =>
  r.name === r.category && russian.has(r.id) ? 'Русская кухня' : r.category;
const searchTerms = (r: Recipe) =>
  normalize(
    [
      r.name,
      r.category,
      ...r.extras,
      ...r.ingredients.map((i) => NAMES[i.id] + ' ' + servingAmount(i, 1)),
    ].join(' '),
  );
const terms = new Map<string, string>(all.map((r) => [r.id, searchTerms(r)]));
const categories = Array.from(new Set(all.map((r) => r.category))).sort(
  (a, b) => a.localeCompare(b, 'ru'),
);
for (const [id, title] of [
  ['ru', 'Русская кухня'],
  ...categories.map((a) => [a, a]),
])
  cat.add(new Option(title, id));
const quantities = new Map<string, number>(),
  checks = new Map<string, Set<string>>();
let selected: Recipe = find(location.hash.slice(1)) ?? all[0];
let parts: number = 1;
let filtered: Recipe[] = all;
let saved: boolean = false;
let in3D: boolean = false;
let model: ReturnType<typeof orbit>;
let timer: number | undefined;
const favorites = new Set<string>();
try {
  const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
  if (Array.isArray(stored)) {
    for (const id of stored) {
      if (typeof id === 'string' && find(id)) favorites.add(id);
    }
  }
} catch {
  // localStorage can be unavailable for an offline file.
}
const checked = () => checks.get(selected.id) || new Set<string>();
const toast = (text: string) => {
  clearTimeout(timer);
  $('toastNote').textContent = text;
  $('toastNote').hidden = false;
  timer = window.setTimeout(() => ($('toastNote').hidden = true), 2400);
};
const showIndex = (visible: boolean) => {
  if (!mobile.matches) return;
  book.classList.toggle('contents', visible);
  if (visible) {
    reveal();
    button('close').focus({ preventScroll: true });
  } else button('open').focus({ preventScroll: true });
};
const reveal = () => {
  const el = results.querySelector('[aria-current]');
  if (!el) return;
  const box = el.getBoundingClientRect(),
    area = results.getBoundingClientRect();
  if (box.top < area.top + 2 || box.bottom > area.bottom - 5)
    el.scrollIntoView({ block: 'nearest' });
};
const favoriteName = (r: Recipe) =>
  safe(
    (favorites.has(r.id) ? 'Убрать из избранного. ' : 'В избранное. ') + r.name,
  );
const syncPages = () => {
  const idx = filtered.indexOf(selected);
  $('page').textContent =
    (idx < 0 ? '—' : String(idx + 1)) + ' / ' + filtered.length;
  button('prev').disabled = button('next').disabled = filtered.length < 2;
  const footPages = document.getElementById('footPages');
  if (footPages) {
    footPages.hidden = filtered.length < 2;
    $('bottomPage').textContent = $('page').textContent;
  }
  for (const a of results.querySelectorAll<HTMLAnchorElement>('.entry')) {
    if (a.dataset.id === selected.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  button('heart').setAttribute(
    'aria-pressed',
    String(favorites.has(selected.id)),
  );
  button('heart').setAttribute('aria-label', favoriteName(selected));
};
const paintList = () => {
  const termsList = normalize(q.value).split(/\s+/);
  filtered = all.filter(
    (r) =>
      (!cat.value ||
        (cat.value === 'ru' ? russian.has(r.id) : cat.value === r.category)) &&
      (!saved || favorites.has(r.id)) &&
      termsList.every((t) => terms.get(r.id)?.includes(t)),
  );
  const filterActive = !!(saved || q.value || cat.value);
  $('total').textContent = String(favorites.size);
  button('saved').setAttribute('aria-pressed', String(saved));
  button('saved').setAttribute(
    'aria-label',
    saved ? 'Показать все рецепты' : 'Избранное',
  );
  button('clear').hidden = !filterActive;
  $('spoiler').hidden = filterActive;
  $('count').textContent = filterActive
    ? 'Найдено ' + filtered.length + ' из ' + all.length
    : 'Все ' + all.length + ' блюда';
  results.innerHTML =
    filtered
      .map(
        (r) =>
          '<div class="line"><a href="#' +
          r.id +
          '" data-id="' +
          r.id +
          '" class="entry">' +
          food(r.id) +
          '<span><strong>' +
          safe(r.name) +
          '</strong><em>' +
          safe(label(r)) +
          '</em></span></a><button type="button" class="like iconBtn" aria-pressed="' +
          favorites.has(r.id) +
          '" data-like="' +
          r.id +
          '" aria-label="' +
          favoriteName(r) +
          '" title="' +
          favoriteName(r) +
          '">' +
          icon('heart') +
          '</button></div>',
      )
      .join('') ||
    '<div class="nothing">' +
      food('lemon') +
      '<strong>' +
      (saved && !favorites.size ? 'Пока нет избранного' : 'Ничего не нашлось') +
      '</strong><p>' +
      (saved && !favorites.size
        ? 'Нажми на сердечко рядом с любимым блюдом.'
        : 'Попробуй другой продукт или категорию.') +
      '</p><button class="reset">Показать все блюда</button></div>';
  syncPages();
};
const paintIngredients = () => {
  const r = selected;
  const done = checked();
  const flag = (k: string) =>
    '<input type="checkbox" data-mark="' +
    k +
    '" ' +
    (done.has(k) ? 'checked' : '') +
    '>';
  const mark = '<span class="check">' + icon('done') + '</span>';
  $('number').textContent = formatServings(parts);
  button('less').disabled = parts === 1;
  button('more').disabled = parts === 6;
  $('items').innerHTML =
    r.ingredients
      .map(
        (i) =>
          '<li><label class="item">' +
          flag(i.id) +
          food(i.id) +
          '<span class="content">' +
          safe(servingAmount(i, parts)) +
          '</span>' +
          mark +
          '</label></li>',
      )
      .join('') +
    (r.extras.length
      ? '<li><label class="item extras">' +
        flag('extras') +
        '<span class="content"><strong>Также понадобится</strong>' +
        safe(r.extras.join(', ')) +
        '</span>' +
        mark +
        '</label></li>'
      : '');
  $('steps').innerHTML = recipeSteps(r, parts)
    .map(
      (text, i) =>
        '<li><label class="step">' +
        flag('step' + i) +
        '<span class="check">' +
        (i + 1) +
        icon('done') +
        '</span><span class="content">' +
        safe(text) +
        '</span></label></li>',
    )
    .join('');
  button('resetMarks').hidden = !done.size;
};
const paintModel = () => {
  model?.dispose();
  model = undefined;
  const host = $('image');
  host.querySelector('canvas')?.remove();
  host.classList.toggle('model', in3D);
  host.querySelector('svg')?.toggleAttribute('hidden', in3D);
  button('plate').innerHTML = in3D
    ? icon('art') + 'Рисунок'
    : icon('3d') + 'Смотреть в 3D';
  if (in3D) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 400;
    canvas.tabIndex = 0;
    canvas.setAttribute(
      'aria-label',
      'Вращай мышью или стрелками. Home вернёт исходный вид.',
    );
    canvas.title = 'Потяни, чтобы повернуть';
    host.append(canvas);
    model = orbit(
      canvas,
      selected.id,
      selected.category === 'Напиток' ? 0.36 : 0.64,
      true,
    );
  }
};
const paintDetail = () => {
  const r = selected;
  const index = all.indexOf(r);
  parts = quantities.get(r.id) || 1;
  const len = r.name.length;
  document.title = r.name + ' · Книга рецептов Принца Лимона';
  $('paper').innerHTML = `
 <div class="printOnly">Принц Лимон · Книга рецептов</div>
 <div class="hero" style="--accent:${accent[index % accent.length]}">
   <div class="heroText">
    <div class="category">${safe(label(r))}</div>
    <h1 class="${len > 14 ? 'long' : len > 8 ? 'medium' : ''} ${r.name.split(' ').some((word) => word.length > 11) ? 'wideWord' : ''}">${safe(r.name)}</h1>
    <div class="servings"><button id="less" aria-label="На порцию меньше">${icon('minus')}</button><span class="number" id="number" aria-live="polite"></span><button id="more" aria-label="На порцию больше">${icon('plus')}</button></div>
   </div>
   <div class="visual">
     <svg class="spark" aria-hidden="true"><use href="#i-star"/></svg><svg class="spark second" aria-hidden="true"><use href="#i-star"/></svg><svg class="spark third" aria-hidden="true"><use href="#i-star"/></svg>
     <div id="image">${food(r.id)}</div><button id="plate" class="plateToggle"></button>
   </div>
 </div>
 <div class="recipe">
   <section>
     <h2>Ингредиенты</h2>
     <ul class="items" id="items"></ul>
   </section>
   <section class="method">
     <div class="ingredientHead"><h2>Как готовить</h2><button class="reset" id="resetMarks" hidden>Снять отметки</button></div>
     <ol class="steps" id="steps"></ol>
   </section>
 </div>
 <footer class="variant">
   <p>Это адаптация для игры. В другом варианте состав и способ приготовления могут отличаться.</p>
   <a href="${safe(r.source.url)}" rel="noopener noreferrer" target="_blank">Другой вариант · ${safe(r.source.publisher)}${icon('out')}</a>
   <div class="printOnly">${safe(r.source.url)}</div>
 </footer>
 <nav id="footPages" aria-label="Листать книгу">
   <button id="backPage">${icon('left')}Назад</button>
   <span id="bottomPage"></span>
   <button id="forwardPage">Дальше${icon('right')}</button>
 </nav>`;
  button('backPage').onclick = () => move(-1);
  button('forwardPage').onclick = () => move(1);
  button('less').onclick = () => changeAmount(-1);
  button('more').onclick = () => changeAmount(1);
  button('plate').onclick = () => {
    in3D = !in3D;
    paintModel();
  };
  button('resetMarks').onclick = () => {
    checks.delete(selected.id);
    paintIngredients();
  };
  paintModel();
  paintIngredients();
  syncPages();
  detail.scrollTop = 0;
};
const setLocation = (r: Recipe) => {
  try {
    history.replaceState(null, '', '#' + r.id);
  } catch {
    location.hash = r.id;
  }
};
const choose = (r: Recipe | undefined, close = true) => {
  if (!r) return;
  const changed = selected !== r;
  selected = r;
  setLocation(r);
  if (changed) paintDetail();
  else syncPages();
  if (close) showIndex(false);
  reveal();
};
const move = (n: number) => {
  const i = filtered.indexOf(selected);
  if (filtered.length)
    choose(filtered[(Math.max(i, 0) + n + filtered.length) % filtered.length]);
};
const narrow = (resetPosition = true) => {
  paintList();
  if (resetPosition) results.scrollTop = 0;
  if (filtered.length && !filtered.includes(selected))
    choose(filtered[0], false);
};
const clear = () => {
  q.value = '';
  cat.value = '';
  saved = false;
  narrow();
  reveal();
};
const like = (id: string) => {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  try {
    localStorage.setItem(key, JSON.stringify([...favorites]));
  } catch {
    toast('Избранное сохранено до закрытия страницы');
  }
  const focused = document.activeElement;
  const active =
    focused instanceof HTMLButtonElement ? focused.dataset.like : undefined;
  narrow(false);
  if (active)
    results
      .querySelector<HTMLButtonElement>('[data-like="' + active + '"]')
      ?.focus({ preventScroll: true });
};
const changeAmount = (n: number) => {
  const now = Math.min(6, Math.max(1, parts + n));
  if (parts !== now) {
    parts = now;
    quantities.set(selected.id, parts);
    paintIngredients();
  }
};
const copy = async () => {
  const value = recipeNote(selected, parts).text;
  try {
    await navigator.clipboard.writeText(value);
    toast('Рецепт скопирован');
    return;
  } catch {}
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  document.body.append(ta);
  let copied = false;
  try {
    ta.select();
    copied = document.execCommand('copy');
  } catch {}
  ta.remove();
  if (copied) toast('Рецепт скопирован');
  else {
    manualText.value = value;
    manual.showModal();
    manualText.select();
  }
};
$('paper').onchange = (e) => {
  if (!(e.target instanceof HTMLInputElement)) return;
  const mark = e.target.dataset.mark;
  if (!mark) return;
  const done = checked();
  if (e.target.checked) done.add(mark);
  else done.delete(mark);
  checks.set(selected.id, done);
  button('resetMarks').hidden = !done.size;
};
button('open').onclick = () => showIndex(true);
button('close').onclick = () => showIndex(false);
button('heart').onclick = () => like(selected.id);
button('saved').onclick = () => {
  saved = !saved;
  narrow();
};
button('clear').onclick = clear;
button('prev').onclick = () => move(-1);
button('next').onclick = () => move(1);
button('copy').onclick = copy;
button('print').onclick = () => window.print();
q.oninput = () => narrow();
cat.onchange = () => narrow();
q.onkeydown = (e) => {
  if (e.key === 'Enter' && filtered.length) choose(filtered[0]);
};
results.onclick = (e) => {
  if (!(e.target instanceof Element)) return;
  const b = e.target.closest('button,a');
  if (!(b instanceof HTMLButtonElement || b instanceof HTMLAnchorElement))
    return;
  if (b.classList.contains('reset')) clear();
  else if (b.dataset.like) like(b.dataset.like);
  else if (b.dataset.id && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault();
    choose(find(b.dataset.id));
  }
};
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !manual.open && book.classList.contains('contents'))
    showIndex(false);
});
window.addEventListener('hashchange', () => {
  const r = find(location.hash.slice(1));
  if (r) {
    clear();
    choose(r);
  }
});
paintList();
paintDetail();
if (mobile.matches && !location.hash) book.classList.add('contents');
reveal();
