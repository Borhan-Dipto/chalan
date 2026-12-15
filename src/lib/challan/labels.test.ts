import { describe, expect, it } from "vitest";
import { CHALLAN_LABELS, getChallanLabels } from "./labels";
import type { ChallanLabels, Locale } from "./labels";

const LOCALES: Locale[] = ["en", "bn"];

describe("CHALLAN_LABELS", () => {
  it("has every key populated (non-empty) for every locale", () => {
    for (const locale of LOCALES) {
      const labels = CHALLAN_LABELS[locale];
      for (const [key, value] of Object.entries(labels) as [keyof ChallanLabels, string][]) {
        expect(value.trim().length, `${locale}.${key} should not be empty`).toBeGreaterThan(0);
      }
    }
  });

  it("gives English and Bangla different text for every key", () => {
    for (const key of Object.keys(CHALLAN_LABELS.en) as (keyof ChallanLabels)[]) {
      expect(CHALLAN_LABELS.en[key]).not.toBe(CHALLAN_LABELS.bn[key]);
    }
  });
});

describe("getChallanLabels", () => {
  it("returns the matching label set for a known locale", () => {
    expect(getChallanLabels("en")).toBe(CHALLAN_LABELS.en);
    expect(getChallanLabels("bn")).toBe(CHALLAN_LABELS.bn);
  });

  it("falls back to the default locale for an unrecognised value", () => {
    expect(getChallanLabels("fr")).toBe(CHALLAN_LABELS.en);
    expect(getChallanLabels("")).toBe(CHALLAN_LABELS.en);
  });
});
