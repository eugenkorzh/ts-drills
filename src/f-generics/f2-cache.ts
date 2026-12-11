export class Cache<K, V> {
  private readonly map = new Map<K, V>();

  get size() {
    return this.map.size;
  }

  get(key: K): V | undefined {
    return this.map.get(key);
  }

  set(key: K, value: V) {
    this.map.set(key, value);
  }

  getOrSet(key: K, make: () => V): V {
    const storedValue = this.get(key);

    if (storedValue !== undefined) {
      return storedValue;
    }

    const newValue: V = make();
    this.map.set(key, newValue);
    
    return newValue;
  }

}

export function memoize<A, R>(fn: (arg: A) => R): (arg: A) => R {
  const cache = new Cache<A, R>();

  return arg => cache.getOrSet(arg, () => fn(arg));
}