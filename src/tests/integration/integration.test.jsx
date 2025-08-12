import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "../../App";

test("increments count when button clicked", () => {
  render(<App />);
  const button = screen.getByText(/increment/i);
  fireEvent.click(button);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});
