import { describe, expect, it } from "vitest";
import { calculateStatuteOfLimitations, pluralizeDays } from "@/lib/statute-calc";

describe("calculateStatuteOfLimitations (ст. 4.5 КоАП РФ)", () => {
  it("adds exactly 1 year to protocol date and computes remaining days", () => {
    const protocolDate = new Date(2026, 2, 15); // 15 March 2026
    const today = new Date(2026, 5, 15); // 15 June 2026
    const result = calculateStatuteOfLimitations(protocolDate, today);

    expect(result.expirationDate.getFullYear()).toBe(2027);
    expect(result.expirationDate.getMonth()).toBe(2);
    expect(result.expirationDate.getDate()).toBe(15);
    expect(result.daysRemaining).toBe(273);
    expect(result.isExpired).toBe(false);
  });

  it("marks statute as expired when today is on or after expiration date", () => {
    const protocolDate = new Date(2025, 0, 10);
    const today = new Date(2026, 0, 15);
    const result = calculateStatuteOfLimitations(protocolDate, today);

    expect(result.isExpired).toBe(true);
    expect(result.daysRemaining).toBe(-5);
  });

  it("pluralizes Russian days accurately", () => {
    expect(pluralizeDays(1)).toBe("день");
    expect(pluralizeDays(2)).toBe("дня");
    expect(pluralizeDays(5)).toBe("дней");
    expect(pluralizeDays(11)).toBe("дней");
    expect(pluralizeDays(21)).toBe("день");
  });
});