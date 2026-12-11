export function groupBy<T, K extends PropertyKey>(items: T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> {
  const groupedItems: Partial<Record<K, T[]>> = {};

  items.forEach(item => {
    const itemKey = keyOf(item);

    (groupedItems[itemKey] ??= []).push(item);
  })

  return groupedItems;
}

export function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  if (!(typeof obj === 'object' && obj !== null && !Array.isArray(obj))) {
    throw new Error("Not an object");
  }

  // safe: every key in K is filled in by the loop below.
  const newObj = {} as Pick<T, K>;

  keys.forEach(key => newObj[key] = obj[key]);

  return newObj;
}