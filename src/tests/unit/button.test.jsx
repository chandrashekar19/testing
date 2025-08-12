import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { Button } from "../../components/button";

test("renders button and handles click", () => {
  const handleClick = vi.fn();
  render(<Button label="Click me" onClick={handleClick} />);
  const btn = screen.getByText(/click me/i);
  fireEvent.click(btn);
  expect(handleClick).toHaveBeenCalledTimes(1);
});
