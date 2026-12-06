import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Carousel } from "@/components/ui/Carousel";

describe("Carousel", () => {
  it("renders a dot per image and advances on Next", () => {
    render(<Carousel images={["/a.jpg", "/b.jpg", "/c.jpg"]} altPrefix="Pic" />);
    const dots = screen.getAllByRole("button", { name: /go to photo/i });
    expect(dots).toHaveLength(3);
    expect(dots[0]).toHaveAttribute("aria-current", "true");

    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(
      screen.getAllByRole("button", { name: /go to photo/i })[1],
    ).toHaveAttribute("aria-current", "true");
  });

  it("wraps to the last photo when Previous is clicked from the first", () => {
    render(<Carousel images={["/a.jpg", "/b.jpg", "/c.jpg"]} altPrefix="Pic" />);
    fireEvent.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(
      screen.getAllByRole("button", { name: /go to photo/i })[2],
    ).toHaveAttribute("aria-current", "true");
  });

  it("exposes a current-slide status and 44px controls while keeping dots compact", () => {
    render(<Carousel images={["/a.jpg", "/b.jpg", "/c.jpg"]} altPrefix="Pic" />);

    expect(screen.getByRole("status")).toHaveTextContent("Pic photo 1 of 3");
    expect(screen.getByRole("button", { name: "Previous photo" })).toHaveClass(
      "h-11",
      "w-11",
    );
    expect(screen.getByRole("button", { name: "Previous photo" })).toHaveAttribute(
      "aria-describedby",
      screen.getByRole("status").id,
    );
    const firstDot = screen.getAllByRole("button", { name: /go to photo/i })[0];
    expect(firstDot).toHaveClass("h-11", "w-11");
    expect(firstDot.querySelector("span")).toHaveClass("h-2", "w-2");

    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByRole("status")).toHaveTextContent("Pic photo 2 of 3");
  });

  it("renders nothing for an empty image list", () => {
    const { container } = render(<Carousel images={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("keeps cover as the default and supports contained screenshots", () => {
    const { rerender } = render(
      <Carousel images={["/a.jpg"]} altPrefix="App screen" />,
    );
    expect(screen.getByRole("img", { name: /app screen/i })).toHaveClass(
      "object-cover",
    );

    rerender(
      <Carousel
        images={["/a.jpg"]}
        altPrefix="App screen"
        imageFit="contain"
      />,
    );
    expect(screen.getByRole("img", { name: /app screen/i })).toHaveClass(
      "object-contain",
    );
  });

  it("navigates slides with ArrowRight and ArrowLeft keys", () => {
    render(<Carousel images={["/a.jpg", "/b.jpg", "/c.jpg"]} altPrefix="Pic" />);
    const group = screen.getByRole("group", { name: "Pic photos" });
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(screen.getByRole("status")).toHaveTextContent("Pic photo 2 of 3");
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(screen.getByRole("status")).toHaveTextContent("Pic photo 1 of 3");
  });
});
