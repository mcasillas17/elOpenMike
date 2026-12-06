import { describe, it, expect } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { SpideyMode } from "@/components/spidey/SpideyMode";

describe("SpideyMode", () => {
  it("toggles the THWIP toast on the spidey:toggle event", () => {
    render(<SpideyMode />);
    expect(screen.queryByText(/THWIP/i)).not.toBeInTheDocument();
    act(() => { window.dispatchEvent(new CustomEvent("spidey:toggle")); });
    expect(screen.getByText(/THWIP/i)).toBeInTheDocument();
    act(() => { window.dispatchEvent(new CustomEvent("spidey:toggle")); });
    expect(screen.queryByText(/THWIP/i)).not.toBeInTheDocument();
  });

  it("sets data-spidey on the root element and dismisses on Escape", () => {
    render(<SpideyMode />);
    expect(document.documentElement.dataset.spidey).toBeUndefined();
    act(() => { window.dispatchEvent(new CustomEvent("spidey:toggle")); });
    expect(document.documentElement.dataset.spidey).toBe("on");
    act(() => { window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); });
    expect(document.documentElement.dataset.spidey).toBeUndefined();
  });

  it("toggles themes from the floating bottom-right pill", () => {
    render(<SpideyMode />);
    const pill = screen.getByRole("button", {
      name: /switch to beyond the spider-verse theme/i,
    });
    act(() => { pill.click(); });
    expect(document.documentElement.dataset.spidey).toBe("on");
    expect(screen.getByText(/THWIP/i)).toBeInTheDocument();
  });
});
