import { sculptDish } from './dishes';
import { Mesh } from './mesh';
import { plate } from './plates';
import { specialties } from './specialties';

export const buildModel = (id: string): Mesh => {
  const m = new Mesh();

  if (specialties[id]) {
    plate(m);
    specialties[id](m);
  } else {
    sculptDish(m, id);
  }

  return m;
};
