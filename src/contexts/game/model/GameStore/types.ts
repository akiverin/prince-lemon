import type { Offer } from 'entities/Recipe/model/rules';
import type { Recipe } from 'entities/Recipe/model/types';
export type Tab = 'kitchen' | 'book' | 'shop';
export type Dialog =
  | {
      kind:
        | 'settings'
        | 'guide'
        | 'hints'
        | 'coast'
        | 'locations'
        | 'reset'
        | 'cart'
        | 'stickers';
    }
  | { kind: 'receipt'; recipe: Recipe }
  | { kind: 'purchase'; offer: Offer };
export type BookTab = 'recipes' | 'home' | 'awards';
