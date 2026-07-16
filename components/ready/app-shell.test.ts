import { describe, expect, it } from "vitest";
import { NAV_LINKS } from "./app-shell";

describe("app navigation", () => {
  it("uses a unique destination and React identity for every item", () => {
    const destinations = NAV_LINKS.map((link) => link.href);
    expect(new Set(destinations).size).toBe(destinations.length);
  });
});
