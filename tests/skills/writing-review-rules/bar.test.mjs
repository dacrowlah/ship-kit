// The review bar that writing-review-rules writes into a repository's
// docs/process/review.md must stay the bar of converging-code-reviews
// section 1. This test reads that section's bar items and fails when one of
// them is missing from the writer's template, so the two cannot drift.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const REPO = fileURLToPath(new URL("../../..", import.meta.url));
const BAR_SKILL = "skills/converging-code-reviews/SKILL.md";
const TEMPLATE = "skills/writing-review-rules/template.md";
const BAR_LEAD = "A finding is BLOCKING only when it is one of:";
const REAL_INPUT_LEAD = "A real input is one of:";
const BREACH_LEAD = "A breach of a binding standard";
const SAFE_DEFAULT_LEAD = "A rare real case";

/** @param {string} text @returns {string} whitespace runs collapsed to one space */
const collapse = (text) => text.replace(/\s+/g, " ").trim();

/** @param {string} text @returns {string} the text without a trailing "(see `<skill>`)" cross-reference */
const stripSeeRef = (text) => text.replace(/\s*\(see `[^`]+`\)(?=[.;,]?$)/, "");

/** @param {string} text @returns {string} the body of section 1, up to the next level-2 heading */
export function sectionOne(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const start = lines.findIndex((line) => /^## 1\. /.test(line));
  if (start === -1) throw new Error(`${BAR_SKILL} has no "## 1." section`);
  const end = lines.findIndex((line, i) => i > start && /^## /.test(line));
  return lines.slice(start + 1, end === -1 ? lines.length : end).join("\n");
}

/** @param {string} body @param {string} lead @returns {string[]} the bullets right after the lead line */
function bulletsAfter(body, lead) {
  const lines = body.split("\n");
  const at = lines.findIndex((line) => line.trim() === lead);
  if (at === -1) throw new Error(`section 1 has no line "${lead}"`);
  const bullets = [];
  for (const line of lines.slice(at + 1)) {
    if (line.trim() === "" && bullets.length === 0) continue;
    const match = /^- (.+)$/.exec(line);
    if (!match) break;
    bullets.push(match[1]);
  }
  if (bullets.length === 0) throw new Error(`section 1 has no bullets after "${lead}"`);
  return bullets;
}

/** @param {string} body @param {string} lead @returns {string} the sentence that starts with the lead */
function sentenceFrom(body, lead) {
  const flat = collapse(body);
  const at = flat.indexOf(lead);
  if (at === -1) throw new Error(`section 1 has no sentence starting "${lead}"`);
  const end = flat.indexOf(". ", at);
  return end === -1 ? flat.slice(at) : flat.slice(at, end + 1);
}

/**
 * The bar items of converging-code-reviews section 1: its bar bullets, its
 * real-input bullets, its breach sentence and its safe-default sentence,
 * each with any trailing "(see `<skill>`)" removed.
 * @param {string} skillText @returns {string[]}
 */
export function barItems(skillText) {
  const body = sectionOne(skillText);
  return [
    ...bulletsAfter(body, BAR_LEAD),
    ...bulletsAfter(body, REAL_INPUT_LEAD),
    sentenceFrom(body, BREACH_LEAD),
    sentenceFrom(body, SAFE_DEFAULT_LEAD),
  ].map((item) => collapse(stripSeeRef(collapse(item))));
}

/** @param {string} skillText @param {string} templateText @returns {string[]} the bar items the template lacks */
export function missingFromTemplate(skillText, templateText) {
  const template = collapse(templateText);
  return barItems(skillText).filter((item) => !template.includes(item));
}

const read = (rel) => readFileSync(join(REPO, rel), "utf8");

test("the writer's template carries every bar item of converging-code-reviews section 1", () => {
  assert.deepEqual(missingFromTemplate(read(BAR_SKILL), read(TEMPLATE)), []);
});

test("section 1 yields its bar bullets, real-input bullets, breach and safe-default sentences", () => {
  const items = barItems(read(BAR_SKILL));
  assert.ok(items.includes("a check that cannot fail;") || items.includes("a check that cannot fail."), "the see-reference is stripped");
  assert.ok(items.some((item) => item.startsWith("a failure the environment can produce")), "the real-input list is read");
  assert.ok(items.some((item) => item.startsWith(BREACH_LEAD) && item.endsWith(".")), "the breach sentence is read");
  assert.ok(items.some((item) => item.startsWith(SAFE_DEFAULT_LEAD) && item.endsWith(".")), "the safe-default sentence is read");
});

const SAMPLE = [
  "# x",
  "## 1. State the bar",
  "",
  BAR_LEAD,
  "",
  "- lost data;",
  "- a check that cannot fail (see `proving-tests-can-fail`).",
  "",
  REAL_INPUT_LEAD,
  "",
  "- a current caller;",
  "- a failure the environment can produce.",
  "",
  "A rare real case gets one safe default. More text.",
  "",
  "A breach of a binding standard blocks when it lets a wrong result",
  "through. Every other breach is a follow-up.",
  "",
  "## 2. Next",
  "- not a bar item;",
].join("\n");

const FULL = [
  "- lost data;",
  "- a check that cannot fail.",
  "- a current caller;",
  "- a failure the environment can",
  "  produce.",
  "A breach of a binding standard blocks when it lets a wrong result through.",
  "A rare real case gets one safe default.",
].join("\n");

test("a template holding every item passes, across line wraps", () => {
  assert.deepEqual(missingFromTemplate(SAMPLE, FULL), []);
});

test("a template missing any one item fails on exactly that item", () => {
  const lines = FULL.split("\n");
  const cases = [
    [0, "lost data;"],
    [1, "a check that cannot fail."],
    [2, "a current caller;"],
    [5, "A breach of a binding standard blocks when it lets a wrong result through."],
    [6, "A rare real case gets one safe default."],
  ];
  for (const [drop, item] of cases) {
    const template = lines.filter((_, i) => i !== drop).join("\n");
    assert.deepEqual(missingFromTemplate(SAMPLE, template), [item]);
  }
});

test("a section 1 without one of the four anchors throws instead of passing", () => {
  for (const lead of [BAR_LEAD, REAL_INPUT_LEAD, BREACH_LEAD, SAFE_DEFAULT_LEAD]) {
    assert.throws(() => barItems(SAMPLE.replace(lead, "Something else")), /section 1 has no/);
  }
  assert.throws(() => barItems("# x\n## 2. Only\n"), /no "## 1\." section/);
});
