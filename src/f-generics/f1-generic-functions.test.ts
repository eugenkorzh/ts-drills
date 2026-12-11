import { describe, it, expect, expectTypeOf } from "vitest";
import { groupBy, pick } from "./f1-generic-functions.js";

type User = { name: string; role: "admin" | "user"; age: number };
const ann: User = { name: "Ann", role: "admin", age: 30 };
const users: User[] = [
  ann,
  { name: "Bob", role: "user", age: 25 },
  { name: "Cid", role: "user", age: 41 },
];

describe("F1 generic functions", () => {
  it("groupBy groups by the key the callback returns", () => {
    const byRole = groupBy(users, (u) => u.role);
    expect(byRole.admin?.map((u) => u.name)).toEqual(["Ann"]);
    expect(byRole.user?.map((u) => u.name)).toEqual(["Bob", "Cid"]);
    expectTypeOf(byRole).toEqualTypeOf<Partial<Record<"admin" | "user", User[]>>>();
  });

  it("pick keeps only the chosen keys, with their types", () => {
    const p = pick(ann, ["name", "age"]);
    expect(p).toEqual({ name: "Ann", age: 30 });
    expectTypeOf(p).toEqualTypeOf<Pick<User, "name" | "age">>();
    // @ts-expect-error "email" is not a key of User
    pick(ann, ["email"]);
  });
});