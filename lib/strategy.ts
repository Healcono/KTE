import { KTE_CATEGORIES } from '../data/strategy';

export type Selections = Record<string, boolean>;

/** رویکرد با بیشترین وزن؛ تا پیش از انتخاب پنج گزینه، پیشنهادی داده نمی‌شود. */
export function recommend(selections: Selections): string | null {
  const scores: Record<string, number> = { EndOfGrant: 0, iKT: 0, Push: 0, Pull: 0, Exchange: 0 };
  let count = 0;
  KTE_CATEGORIES.forEach((cat) =>
    cat.options.forEach((opt) => {
      if (!selections[opt.id]) return;
      count++;
      Object.entries(opt.weights).forEach(([name, weight]) => (scores[name] += weight));
    })
  );
  const top = Object.entries(scores).reduce((a, b) => (a[1] > b[1] ? a : b));
  return count >= 5 && top[1] > 0 ? top[0] : null;
}
