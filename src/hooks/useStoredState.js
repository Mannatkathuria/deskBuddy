import { useEffect, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";

/** useState that is loaded from and saved to localStorage. */
export default function useStoredState(key, fallback, isValid) {
  const [value, setValue] = useState(() => readJSON(key, fallback, isValid));

  useEffect(() => {
    writeJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}
