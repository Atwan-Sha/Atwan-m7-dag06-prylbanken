import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Prylar from "./Prylar.tsx";
import { prylar } from "../data/prylar.ts";

const ingen = () => {};

describe("Prylar", () => {
  it("har rubriken Prylar att låna och ett kort per pryl", () => {
    render(<Prylar prylar={prylar} favoriter={[]} lanadeIds={[]} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByRole("heading", { level: 2, name: "Prylar att låna" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
  });
  it("visar Inga prylar än. när listan är tom", () => {
    render(<Prylar prylar={[]} favoriter={[]} lanadeIds={[]} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByText("Inga prylar än.")).toBeInTheDocument();
  });
  it("markerar favoriter", () => {
    render(<Prylar prylar={prylar} favoriter={[2]} lanadeIds={[]} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "true");
  });
  it("markerar redan lånade prylar", () => {
    render(<Prylar prylar={prylar} favoriter={[]} lanadeIds={[1]} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getAllByRole("button", { name: "I din lista" })).toHaveLength(1);
  });
  it("skickar vidare klick på Låna med prylen", async () => {
    const user = userEvent.setup();
    const onLana = vi.fn();
    render(<Prylar prylar={prylar} favoriter={[]} lanadeIds={[]} onLana={onLana} onToggleFavorit={ingen} />);
    await user.click(screen.getAllByRole("button", { name: "Låna" })[0]);
    expect(onLana).toHaveBeenCalledWith(prylar[0]);
  });
});
