import { describe, it, expect, expectTypeOf, vi } from "vitest";
import { Cache, memoize } from "./f2-cache.js";

describe("F2 generic class", () => {
  it("Cache stores typed values", () => {
    const c = new Cache<string, number>();
    c.set("a", 1);
    expect(c.get("a")).toBe(1);
    expect(c.get("b")).toBeUndefined();
    expect(c.size).toBe(1);
    expectTypeOf(c.get("a")).toEqualTypeOf<number | undefined>();
    // @ts-expect-error the value must be a number
    c.set("b", "two");
  });

  it("getOrSet calls make only on a miss", () => {
    const c = new Cache<string, number>();
    const make = vi.fn(() => 42);
    expect(c.getOrSet("x", make)).toBe(42);
    expect(c.getOrSet("x", make)).toBe(42);
    expect(make).toHaveBeenCalledTimes(1);
    expectTypeOf(c.getOrSet("x", make)).toEqualTypeOf<number>();
  });

  it("memoize keeps the types and runs fn once per argument", () => {
    const slowSquare = vi.fn((n: number) => n * n);
    const square = memoize(slowSquare);
    expect(square(4)).toBe(16);
    expect(square(4)).toBe(16);
    expect(slowSquare).toHaveBeenCalledTimes(1);
    expectTypeOf(square).toEqualTypeOf<(arg: number) => number>();
  });
});