import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PrylKort from "./PrylKort.tsx";
import type { Pryl } from "../types.ts";

const borrmaskin: Pryl = { id: 1, namn: "Borrmaskin", kategori: "Verktyg", prisPerDag: 40, emoji: "🔧", ledig: true, agare: "Sara" };
const utlanad: Pryl = { ...borrmaskin, id: 3, namn: "Cykelpump", ledig: false };
const ingen = () => {};

describe("PrylKort", () => {
  it("visar namn, kategori, ägare och pris", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} lanad={false} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByRole("heading", { level: 3, name: "Borrmaskin" })).toBeInTheDocument();
    expect(screen.getByText("Verktyg")).toBeInTheDocument();
    expect(screen.getByText("Ägare: Sara")).toBeInTheDocument();
    expect(screen.getByText("40 kr per dag")).toBeInTheDocument();
  });
  it("visar Ledig och aktiv Låna-knapp", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} lanad={false} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByText("Ledig")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeEnabled();
  });
  it("stänger av Låna för en utlånad pryl", () => {
    render(<PrylKort pryl={utlanad} favorit={false} lanad={false} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByText("Utlånad")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeDisabled();
  });
  it("anropar onLana med hela prylen vid klick", async () => {
    const user = userEvent.setup();
    const onLana = vi.fn();
    render(<PrylKort pryl={borrmaskin} favorit={false} lanad={false} onLana={onLana} onToggleFavorit={ingen} />);
    await user.click(screen.getByRole("button", { name: "Låna" }));
    expect(onLana).toHaveBeenCalledWith(borrmaskin);
  });
  it("visar I din lista (avstängd) när prylen redan är lånad", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} lanad={true} onLana={ingen} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "I din lista" })).toBeDisabled();
  });
  it("har kvar favoritknappen", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<PrylKort pryl={borrmaskin} favorit={true} lanad={false} onLana={ingen} onToggleFavorit={onToggle} />);
    const knapp = screen.getByRole("button", { name: "Favorit: Borrmaskin" });
    expect(knapp).toHaveAttribute("aria-pressed", "true");
    await user.click(knapp);
    expect(onToggle).toHaveBeenCalledWith(1);
  });
});
