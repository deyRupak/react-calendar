import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Calendar } from "./Calendar";

describe("Calendar component", () => {
  it("renders month and year from date prop", () => {
    render(<Calendar date="01/01/2026" />);

    expect(
      screen.getByText("January 2026")
    ).toBeInTheDocument();
  });

  it("renders days of the week", () => {
    render(<Calendar date="01/01/2026" />);

    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  it("highlights the selected date", () => {
    render(<Calendar date="15/12/2026" />);

    const selectedDay = screen.getByText("15");
    expect(selectedDay).toHaveClass("selected");
  });

  it("updates calendar when input date changes", () => {
    render(<Calendar date="01/01/2026" />);

    const input = screen.getByPlaceholderText("DD/MM/YYYY");
    fireEvent.change(input, { target: { value: "10/01/2027" } });

    expect(
      screen.getByText("January 2027")
    ).toBeInTheDocument();

    expect(screen.getByText("10")).toHaveClass("selected");
  });

  it("falls back to default date for invalid input", () => {
    render(<Calendar date="01/01/2026" />);

    const input = screen.getByPlaceholderText("DD/MM/YYYY");
    fireEvent.change(input, { target: { value: "99/99/9999" } });

    expect(
      screen.getByText("January 2026")
    ).toBeInTheDocument();
  });
});
