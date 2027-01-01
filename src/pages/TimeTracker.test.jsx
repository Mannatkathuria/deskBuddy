import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import TimeTracker from "./TimeTracker";

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-03-10T10:00:00"));
});
afterEach(() => vi.useRealTimers());

test("keeps the correct time when the view is closed and reopened", () => {
  const first = render(<TimeTracker />);
  fireEvent.click(screen.getByRole("button", { name: /start/i }));
  first.unmount();

  act(() => vi.advanceTimersByTime(90_000));
  render(<TimeTracker />);
  expect(screen.getByRole("heading", { name: "00 : 01 : 30" })).toBeInTheDocument();
});

test("does not count earlier days in today's total", () => {
  localStorage.setItem(
    "sessions",
    JSON.stringify([{ id: Date.parse("2026-03-09T10:00:00"), duration: 500 }]),
  );
  render(<TimeTracker />);
  expect(screen.getByText(/Start tracking to record/)).toBeInTheDocument();
});
