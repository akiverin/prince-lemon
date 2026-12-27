import { PRODUCT_IDS, type ProductId } from '../types';

import { sculptDish } from './dishes';
import { Mesh } from './mesh';
import { plate } from './plates';
import { sculptProduct } from './products';
import { specialties } from './specialties';

export const buildModel = (id: string): Mesh => {
  const m = new Mesh();

  if (PRODUCT_IDS.includes(id as ProductId)) {
    sculptProduct(m, id as ProductId);
  } else if (specialties[id]) {
    plate(m);
    specialties[id](m);
  } else {
    sculptDish(m, id);
  }

  return m;
};
