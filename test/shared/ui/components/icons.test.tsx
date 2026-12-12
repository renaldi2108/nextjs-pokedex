import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "@/shared/ui/components/icons";

describe("Icon", () => {
  it("draws icons hidden from screen readers", () => {
    const { container } = render(<Icon name="search" size={18} className="x" />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("width", "18");
    expect(svg).toHaveClass("x");
    render(<Icon name="favorite" />);
  });
});
