import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { HolidayProvider, HolidaySwitch, HolidayBanner, SnowFall } from "@/components/holiday-theme";

function Theme() {
  return <HolidayProvider><HolidaySwitch /><HolidayBanner /><SnowFall /></HolidayProvider>;
}

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("Switchable Christmas interface", () => {
  it("removes decorations when switched off and remembers that choice", () => {
    const { unmount } = render(<Theme />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    expect(screen.getByTestId("holiday-snow")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    expect(screen.queryByTestId("holiday-snow")).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "冬日寄语" })).not.toBeInTheDocument();
    unmount();
    render(<Theme />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByTestId("holiday-snow")).toBeInTheDocument();
  });

  it("remembers a dismissed greeting without disabling the Christmas interface", () => {
    const { unmount } = render(<Theme />);
    fireEvent.click(screen.getByRole("button", { name: "收起冬日寄语" }));
    expect(screen.queryByRole("region", { name: "冬日寄语" })).not.toBeInTheDocument();
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    unmount();
    render(<Theme />);
    expect(screen.queryByRole("region", { name: "冬日寄语" })).not.toBeInTheDocument();
  });
});