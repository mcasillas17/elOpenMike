import { beforeEach, describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { SpideyMode } from "@/components/spidey/SpideyMode";

beforeEach(() => {
  delete document.documentElement.dataset.spidey;
});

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

  it("toggles themes from the floating bottom-right pill and persists preference", () => {
    const store = new Map<string, string>();
    const setItem = vi.fn((k: string, v: string) => store.set(k, v));
    const getItem = vi.fn((k: string) => store.get(k) ?? null);
    vi.stubGlobal("localStorage", { getItem, setItem });

    try {
      const { unmount } = render(<SpideyMode />);
      const pill = screen.getByRole("button", {
        name: /switch to beyond the spider-verse theme/i,
      });
      act(() => { pill.click(); });
      expect(document.documentElement.dataset.spidey).toBe("on");
      expect(setItem).toHaveBeenCalledWith("elopenmike:theme", "spider-verse");
      expect(screen.getByText(/THWIP/i)).toBeInTheDocument();
      unmount();

      // Simulate pre-paint script restoring data-spidey before React hydrates.
      document.documentElement.dataset.spidey = "on";
      render(<SpideyMode />);
      expect(document.documentElement.dataset.spidey).toBe("on");
      expect(screen.queryByText(/THWIP/i)).not.toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /switch to brand new day theme/i }),
      ).toBeInTheDocument();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
