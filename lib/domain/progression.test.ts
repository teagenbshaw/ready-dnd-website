import { describe, expect, it } from "vitest";
import { levelFromXp, progressWithinLevel, recommendClasses, xpForTask } from "./progression";

describe("progression economy", () => {
  it("starts at level one and advances every 100 XP", () => {
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(99)).toBe(1);
    expect(levelFromXp(100)).toBe(2);
    expect(progressWithinLevel(145)).toEqual({ current: 45, required: 100 });
  });

  it("plateaus estimated-duration XP", () => {
    expect(xpForTask(5)).toBe(10);
    expect(xpForTask(25)).toBe(40);
    expect(xpForTask(60)).toBe(80);
    expect(xpForTask(600)).toBe(80);
  });

  it("recommends classes from the user’s signals without assigning one", () => {
    const recommendations = recommendClasses({ terrain: ["health"], resistance: ["energy"], strengths: ["adaptability"], questStyle: "flexible" });
    expect(recommendations[0]).toBe("Ranger");
    expect(recommendations).toHaveLength(3);
  });
});
