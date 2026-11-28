import { describe, expect, it } from "vitest";
import { analyticsAllowed } from "./analytics";

describe("analyticsAllowed", () => {
  it("runs only with a project token in a non-automated browser", () => {
    expect(analyticsAllowed({ token: "phc_example", webdriver: false })).toBe(true);
    expect(analyticsAllowed({ token: "phc_example", webdriver: true })).toBe(false);
    expect(analyticsAllowed({ token: "", webdriver: false })).toBe(false);
    expect(analyticsAllowed({ webdriver: false })).toBe(false);
  });
});
