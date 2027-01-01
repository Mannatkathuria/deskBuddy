import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Login from "./Login";

test("submits with the keyboard and shows an inline error", async () => {
  render(<Login setPage={() => {}} setUser={() => {}} setDarkMode={() => {}} />);
  fireEvent.submit(screen.getByLabelText("Password").closest("form"));
  expect(await screen.findByRole("alert")).toHaveTextContent("Invalid username or password.");
});
