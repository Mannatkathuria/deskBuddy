/** Safe wrappers around localStorage: it can be full, blocked or hold bad data. */
export function readItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Could not save "${key}"`, error);
    return false;
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Could not remove "${key}"`, error);
  }
}

export function readJSON(key, fallback, isValid = () => true) {
  const raw = readItem(key);
  if (raw === null) return fallback;

  try {
    const value = JSON.parse(raw);
    if (isValid(value)) return value;
  } catch {
    // handled below
  }

  // Keep a copy so that a later save does not destroy the only one.
  writeItem(`${key}:corrupt`, raw);
  return fallback;
}

export function writeJSON(key, value) {
  return writeItem(key, JSON.stringify(value));
}

export const isRecordList = (value) =>
  Array.isArray(value) && value.every((item) => item !== null && typeof item === "object");
