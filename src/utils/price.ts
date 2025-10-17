
 /*It Returns the index of the highest price in the array.*/

export function maxPriceIndex(prices: number[]): number {
  if (!prices.length) throw new Error('No prices provided');
  let idx = 0;
  let max = -Infinity;
  prices.forEach((p, i) => {
    if (Number.isNaN(p)) throw new Error(`Invalid price at index ${i}`);
    if (p > max) { max = p; idx = i; }
  });
  return idx;
}

/* Here return item indexes sorted by price (desc).*/

export function rankIndexesByPrice(prices: number[]): number[] {
  if (!prices.length) throw new Error('No prices provided');
  return prices
    .map((p, i) => {
      if (Number.isNaN(p)) throw new Error(`Invalid price at index ${i}`);
      return { p, i };
    })
    .sort((a, b) => b.p - a.p)
    .map(x => x.i);
}

/*Here it Returns the index (0-based) of the Nth highest/lowest price.*/
 
export function nthIndexByRank(
  prices: number[],
  rank: number,
  order: 'desc' | 'asc' = 'desc'
): number {
  if (rank < 1) throw new Error('rank must be >= 1');
  const desc = rankIndexesByPrice(prices);     // highest → lowest
  const list = order === 'desc' ? desc : [...desc].reverse(); // lowest → highest if 'asc'
  const idx = list[rank - 1];
  if (idx === undefined) throw new Error(`rank ${rank} out of range (count=${prices.length})`);
  return idx;
}


 /* Pick 'count' item indexes starting at a given rank (1-based).*/

export function pickByRank(
  prices: number[],
  rank: number,
  count = 1,
  order: 'desc' | 'asc' = 'desc'): number[] 
  {
  if (rank < 1) throw new Error('rank must be >= 1');
  if (count < 1) throw new Error('count must be >= 1');
  const desc = rankIndexesByPrice(prices);     // highest → lowest
  const list = order === 'desc' ? desc : [...desc].reverse();
  const start = rank - 1;
  const slice = list.slice(start, start + count);
  if (!slice.length) throw new Error(`Nothing to pick: rank=${rank}, count=${count}, total=${prices.length}`);
  return slice;
 }

