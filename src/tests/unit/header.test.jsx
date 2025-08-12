import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Header } from "../../components/Header";

test("renders header title", () => {
  render(<Header title="Hello World" />);
  expect(screen.getByText(/hello world/i)).toBeInTheDocument();
});
