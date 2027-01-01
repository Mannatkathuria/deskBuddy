// @vitest-environment node
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createAccount, getSessionUser, signIn, signOut } from "./auth";

const store = new Map();
vi.stubGlobal("localStorage", {
  getItem: (k) => store.get(k) ?? null,
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
});

const account = { name: "Alex", username: "alex", password: "secret123" };

describe("auth", () => {
  beforeEach(() => store.clear());

  test("never stores the password and survives sign-out", async () => {
    await createAccount(account);
    expect(store.get("user")).not.toContain("secret123");
    expect(await signIn("alex", "secret123")).toMatchObject({ name: "Alex" });
    signOut();
    expect(getSessionUser()).toBeNull();
    expect(await signIn("alex", "secret123")).not.toBeNull();
  });

  test("rejects a wrong password", async () => {
    await createAccount(account);
    expect(await signIn("alex", "nope")).toBeNull();
    expect(getSessionUser()).toBeNull();
  });

  test("upgrades an old plain-text account", async () => {
    store.set("user", JSON.stringify(account));
    expect(await signIn("alex", "secret123")).not.toBeNull();
    expect(JSON.parse(store.get("user")).password).toBeUndefined();
  });
});
