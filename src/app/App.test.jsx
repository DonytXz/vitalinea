import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders the Vitalínea product page", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Vitalínea® Bebible Fresa/i }),
  ).toBeInTheDocument();
});
