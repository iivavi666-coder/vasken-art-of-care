import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroFilm } from "./HeroFilm";

const frames = [
  { src: "/first.jpg", alt: "Salon interior" },
  { src: "/second.jpg", alt: "" },
];

function motionPreference(reduced: boolean) {
  vi.stubGlobal("matchMedia", () => ({
    matches: reduced,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

beforeEach(() => {
  vi.useFakeTimers();
  motionPreference(false);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Homepage photo loading", () => {
  it("starts deferred loading when the first photo was already cached before hydration", () => {
    vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(1920);
    const { container } = render(<HeroFilm frames={frames} />);
    expect(container.querySelectorAll("img")).toHaveLength(1);
    act(() => vi.advanceTimersByTime(3500));
    expect(container.querySelectorAll("img")).toHaveLength(2);
  });

  it("keeps hidden photos off the request path until the first photo loads", () => {
    const { container } = render(<HeroFilm frames={frames} />);
    act(() => vi.advanceTimersByTime(10000));
    expect(container.querySelectorAll("img")).toHaveLength(1);
    fireEvent.load(screen.getByRole("img", { name: "Salon interior" }));
    act(() => vi.advanceTimersByTime(3499));
    expect(container.querySelectorAll("img")).toHaveLength(1);
    act(() => vi.advanceTimersByTime(1));
    expect(container.querySelectorAll("img")).toHaveLength(2);
  });

  it("does not download hidden photos automatically for reduced motion", () => {
    motionPreference(true);
    const { container } = render(<HeroFilm frames={frames} />);
    fireEvent.load(screen.getByRole("img", { name: "Salon interior" }));
    act(() => vi.advanceTimersByTime(20000));
    expect(container.querySelectorAll("img")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Play slideshow" })).toBeDefined();
  });

  it("allows visitors to pause before hidden photos download", () => {
    const { container } = render(<HeroFilm frames={frames} />);
    fireEvent.load(screen.getByRole("img", { name: "Salon interior" }));
    fireEvent.click(screen.getByRole("button", { name: "Pause slideshow" }));
    act(() => vi.advanceTimersByTime(20000));
    expect(container.querySelectorAll("img")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Play slideshow" })).toBeDefined();
  });
});
