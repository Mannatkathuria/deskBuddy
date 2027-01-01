import { beforeEach, describe, expect, test } from "vitest";
import { isRecordList, readJSON } from "./storage";

describe("readJSON", () => {
  beforeEach(() => localStorage.clear());

  test("returns the fallback and keeps a backup when data is corrupt", () => {
    localStorage.setItem("k", "{not json");
    expect(readJSON("k", [])).toEqual([]);
    expect(localStorage.getItem("k:corrupt")).toBe("{not json");
  });

  test("rejects data of the wrong shape", () => {
    localStorage.setItem("k", '{"a":1}');
    expect(readJSON("k", [], isRecordList)).toEqual([]);
  });
});
