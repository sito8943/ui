/// <reference types="node" />
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

// Read from disk: vitest does not process CSS, so a `?raw` import is empty.
const read = (path: string) =>
  readFileSync(`${process.cwd()}/src/${path}`, "utf8");

const tooltipCss = read("components/atoms/Tooltip/styles.css");
const menuCss = read("components/molecules/ContextMenu/styles.css");
const themeCss = read("styles/theme.css");

const flat = (css: string) => css.replace(/\s+/g, " ");

describe("Tooltip while its trigger is expanded", () => {
  // Every rule that shows the content must skip an expanded trigger, or the
  // tooltip sits over the menu or panel the trigger just opened.
  it("never shows over an open menu or panel", () => {
    const showRules = [
      ...flat(tooltipCss).matchAll(/([^{}]+)\{[^{}]*opacity: 1;/g),
    ].map((match) => match[1]);
    expect(showRules.length).toBeGreaterThan(0);
    for (const selector of showRules) {
      expect(selector).toMatch(
        /:not\(\s*:has\(\[aria-expanded="true"\]\)\s*\)/,
      );
    }
  });
});

describe("ContextMenu width", () => {
  it("takes its items' width through a token", () => {
    expect(flat(menuCss)).toContain(
      "width: var(--sito-ui-size-context-menu-width, max-content);",
    );
    expect(themeCss).toContain(
      "--sito-ui-size-context-menu-width: max-content;",
    );
  });
});
