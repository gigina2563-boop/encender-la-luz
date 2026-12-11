import { describe, expect, it } from "vitest";
import { UI_STRINGS } from "../client/src/i18n/uiStrings";
import { SUPPORTED_LOCALES } from "../shared/types";

describe("9-Language Localization Completeness", () => {
  const enKeys = Object.keys(UI_STRINGS.en);

  it("provides every required UI key across all 9 locales without empty strings", () => {
    for (const locale of SUPPORTED_LOCALES) {
      const dict = UI_STRINGS[locale.code] as unknown as Record<string, string>;
      expect(dict).toBeDefined();
      for (const key of enKeys) {
        expect(typeof dict[key]).toBe("string");
        expect(dict[key].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("contains zero CJK Hanzi characters inside Korean UI strings", () => {
    const koDict = UI_STRINGS.ko as unknown as Record<string, string>;
    const hanziRegex = /[\u4e00-\u9fff]/;
    for (const [key, val] of Object.entries(koDict)) {
      expect(hanziRegex.test(val), `Hanzi detected in ko.${key}: ${val}`).toBe(
        false
      );
    }
  });
});
