import { render, screen, fireEvent } from "@testing-library/react";
import Tabs from "../components/Tabs";

test("renders initial tabs", () => {
  render(<Tabs />);
  expect(screen.getByText("Tab 1")).toBeInTheDocument();
});

test("adds new tab", () => {
  render(<Tabs />);
  fireEvent.click(screen.getByText("+"));
  expect(screen.getByText("New Tab")).toBeInTheDocument();
});

test("deletes tab", () => {
  render(<Tabs />);
  fireEvent.click(screen.getAllByText("×")[0]);
  expect(screen.queryByText("Tab 1")).not.toBeInTheDocument();
});
