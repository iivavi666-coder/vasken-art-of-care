import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionFilm } from "./MotionFilm";

let intersect: (visible: boolean) => void;
let play: ReturnType<typeof vi.spyOn>;
let pause: ReturnType<typeof vi.spyOn>;
function preference(reduced: boolean) {
  vi.stubGlobal("matchMedia", () => ({ matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
}
beforeEach(() => {
  preference(false);
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) {
      intersect = (visible) => callback([{ isIntersecting: visible } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
    }
    observe() {}
    disconnect() {}
  });
  play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("Editorial film playback", () => {
  it("does not request footage until visible, and pauses off-screen", () => {
    const { container } = render(<MotionFilm src="/film.mp4" poster="/poster.webp" title="Movement" />);
    expect(container.querySelector("video")).not.toHaveAttribute("src");
    expect(play).not.toHaveBeenCalled();
    act(() => intersect(true));
    expect(container.querySelector("video")).toHaveAttribute("src", "/film.mp4");
    expect(play).toHaveBeenCalled();
    pause.mockClear();
    act(() => intersect(false));
    expect(pause).toHaveBeenCalled();
  });
  it("keeps reduced-motion visitors on the poster unless they press play", () => {
    preference(true);
    const { container } = render(<MotionFilm src="/film.mp4" poster="/poster.webp" title="Movement" />);
    act(() => intersect(true));
    expect(container.querySelector("video")).not.toHaveAttribute("src");
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Play Movement" }));
    expect(play).toHaveBeenCalled();
  });
  it("preserves an explicit pause when leaving and returning to the film", () => {
    render(<MotionFilm src="/film.mp4" poster="/poster.webp" title="Movement" />);
    act(() => intersect(true));
    fireEvent.click(screen.getByRole("button", { name: "Pause Movement" }));
    play.mockClear();
    act(() => intersect(false));
    act(() => intersect(true));
    expect(play).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play Movement" })).toBeInTheDocument();
  });
  it("pauses when the browser tab is hidden", () => {
    render(<MotionFilm src="/film.mp4" poster="/poster.webp" title="Movement" />);
    act(() => intersect(true));
    pause.mockClear();
    vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    expect(pause).toHaveBeenCalled();
  });
  it("ignores a pending play rejection after an automatic off-screen pause", async () => {
    let rejectPlay: (reason: unknown) => void = () => {};
    play.mockImplementationOnce(() => new Promise<void>((_resolve, reject) => { rejectPlay = reject; }));
    render(<MotionFilm src="/film.mp4" poster="/poster.webp" title="Movement" />);
    act(() => intersect(true));
    act(() => intersect(false));
    await act(async () => rejectPlay(new DOMException("Paused while loading", "AbortError")));
    expect(screen.getByRole("button", { name: "Pause Movement" })).toBeInTheDocument();
    act(() => intersect(true));
    expect(play).toHaveBeenCalledTimes(2);
  });
});