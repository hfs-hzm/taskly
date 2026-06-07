import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the app header", () => {
  render(<App />);
  expect(screen.getByText("Taskly")).toBeInTheDocument();
});

test("renders the New Task button", () => {
  render(<App />);
  expect(screen.getByRole("button", { name: /new task/i })).toBeInTheDocument();
});
