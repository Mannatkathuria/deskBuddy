/**
 * Local, single-account sign-in. This is NOT real security: everything lives in
 * the browser and can be read or edited there. It only avoids storing the
 * password as plain text. Real authentication needs a server.
 */
import { readItem, readJSON, removeItem, writeItem, writeJSON } from "./storage";

const ACCOUNT_KEY = "user";
const SESSION_KEY = "session";
const ITERATIONS = 600_000;

const toHex = (bytes) =>
  Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (hex) => Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16));

async function derive(password, salt, iterations) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    key,
    256,
  );
  return toHex(bits);
}

export const getAccount = () =>
  readJSON(ACCOUNT_KEY, null, (v) => v !== null && typeof v === "object");

export async function createAccount({ name, username, password }) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derive(password, salt, ITERATIONS);
  const account = { name, username, salt: toHex(salt), hash, iterations: ITERATIONS };
  if (!writeJSON(ACCOUNT_KEY, account)) throw new Error("Could not save the account");
}

/** Resolves to the signed-in user, or null if the credentials are wrong. */
export async function signIn(username, password) {
  const account = getAccount();
  if (!account || account.username !== username) return null;

  if (typeof account.password === "string") {
    // Account saved by an older version: verify once, then replace the plain text.
    if (account.password !== password) return null;
    await createAccount(account);
  } else {
    const hash = await derive(password, fromHex(account.salt), account.iterations);
    if (hash !== account.hash) return null;
  }

  writeItem(SESSION_KEY, username);
  return { name: account.name, username };
}

export function getSessionUser() {
  const account = getAccount();
  if (!account || readItem(SESSION_KEY) !== account.username) return null;
  return { name: account.name, username: account.username };
}

/** Ends the session only. The account stays so the user can sign in again. */
export const signOut = () => removeItem(SESSION_KEY);
