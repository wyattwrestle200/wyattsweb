import { describe, expect, it } from "vitest";
import { total } from "@/site/content";

describe("price receipt", () => {
  it("adds up plain picks", () => {
    expect(total(["starter", "assistant"])).toMatchObject({ once: 598, monthly: 0, deals: [] });
  });
  it("gives the full package price: $399 setup, $179 a month", () => {
    expect(total(["starter", "care", "social"])).toMatchObject({ once: 399, monthly: 179 });
  });
  it("gives the calls and reviews price: $199 setup, $79 a month", () => {
    expect(total(["calls", "reviews"])).toMatchObject({ once: 199, monthly: 79 });
  });
});
