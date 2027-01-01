import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { HeroFilm } from "./HeroFilm";
afterEach(() => { cleanup(); vi.useRealTimers(); });
it("keeps the opening static without controls or hidden image downloads", () => {
  vi.useFakeTimers();
  const { container } = render(<HeroFilm image={{src: "/first.jpg", alt: "Salon interior"}} />);
  vi.advanceTimersByTime(30000);
  expect(container.querySelectorAll("img")).toHaveLength(1);
  expect(screen.getByRole("img", {name: "Salon interior"}).getAttribute("src")).toBe("/first.jpg");
  expect(screen.queryByRole("button")).toBeNull();
});
