// The review bar that writing-review-rules writes into a repository's
// .agents/skills/reviewing-changes/reference.md must stay the bar of converging-code-reviews
// section 1, and its simplification pass must keep the fix-round rule of
// simplifying-a-change. This test reads those sources and fails when the
// writer's template lacks one of their items, compared whole, so the two
// cannot drift and a changed meaning cannot hide inside a longer line.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const REPO = fileURLToPath(new URL("../../..", import.meta.url));
const BAR_SKILL = "skills/converging-code-reviews/SKILL.md";
const PASS_SKILL = "skills/simplifying-a-change/SKILL.md";
const TEMPLATE = "skills/writing-review-rules/template.md";
const BAR_LEAD = "A finding is BLOCKING only when it is one of:";
const REAL_INPUT_LEAD = "A real input is one of:";
const BREACH_LEAD = "A breach of a binding standard";
const SAFE_DEFAULT_LEAD = "A rare real case";
const FIX_ROUND_LEAD = "After a fix round";
/** A trailing "(see `<skill>`)" cross-reference. */
const SEE_REF = /\s*\(see `[^`]+`\)(?=[.;,]?$)/;

/** @param {string} text @returns {string} whitespace runs collapsed to one space */
const collapse = (text) => text.replace(/\s+/g, " ").trim();

/** @param {string} text @returns {string[]} the text's paragraphs, each collapsed to one line */
const paragraphs = (text) => text.replace(/\r\n/g, "\n").split(/\n\s*\n/).map(collapse).filter((p) => p !== "");

/** @param {string} text @returns {string[]} the text's sentences, split after a period */
const sentences = (text) => paragraphs(text).flatMap((p) => p.split(/(?<=\.)\s+/));

/** @param {string} body @param {string} lead @returns {string[]} the `- ` bullet lines right after the lead line */
function bulletsAfter(body, lead) {
  const lines = body.split("\n");
  const at = lines.findIndex((line) => line.trim() === lead);
  if (at === -1) throw new Error(`section 1 has no line "${lead}"`);
  const bullets = [];
  for (const line of lines.slice(at + 1)) {
    if (line.trim() === "" && bullets.length === 0) continue;
    if (!line.startsWith("- ")) break;
    bullets.push(collapse(line).replace(SEE_REF, ""));
  }
  if (bullets.length === 0) throw new Error(`section 1 has no bullets after "${lead}"`);
  return bullets;
}

/** @param {string} body @param {string} lead @param {(text: string) => string[]} split @returns {string} */
function unitFrom(body, lead, split) {
  const found = split(body).find((unit) => unit.startsWith(lead));
  if (found === undefined) throw new Error(`section 1 has no paragraph starting "${lead}"`);
  return found;
}

/**
 * The bar items of converging-code-reviews section 1, each compared whole:
 * its two lead lines, every bullet line under them (a trailing
 * "(see `<skill>`)" removed), and the whole breach and safe-default paragraphs.
 * @param {string} skillText @returns {{kind: "line" | "paragraph", text: string}[]}
 */
export function barItems(skillText) {
  const lines = skillText.replace(/\r\n/g, "\n").split("\n");
  const start = lines.findIndex((line) => /^## 1\. /.test(line));
  if (start === -1) throw new Error(`${BAR_SKILL} has no "## 1." section`);
  const end = lines.findIndex((line, i) => i > start && /^## /.test(line));
  const body = lines.slice(start + 1, end === -1 ? lines.length : end).join("\n");
  const asLines = [BAR_LEAD, ...bulletsAfter(body, BAR_LEAD), REAL_INPUT_LEAD, ...bulletsAfter(body, REAL_INPUT_LEAD)];
  return [
    ...asLines.map((text) => ({ kind: "line", text })),
    ...[BREACH_LEAD, SAFE_DEFAULT_LEAD].map((lead) => ({ kind: "paragraph", text: unitFrom(body, lead, paragraphs) })),
  ];
}

/** @param {string} passText @returns {string} the fix-round sentence of simplifying-a-change */
export function fixRoundSentence(passText) {
  return unitFrom(passText, FIX_ROUND_LEAD, sentences);
}

/**
 * @param {string} skillText @param {string} passText @param {string} templateText
 * @returns {string[]} the items the template lacks: a line item must be a whole
 *   line, a paragraph item a whole paragraph, the fix-round item a whole sentence
 */
export function missingFromTemplate(skillText, passText, templateText) {
  const lines = new Set(templateText.split("\n").map(collapse));
  const paras = new Set(paragraphs(templateText));
  const sents = new Set(sentences(templateText));
  const missing = barItems(skillText)
    .filter((item) => !(item.kind === "line" ? lines : paras).has(item.text))
    .map((item) => item.text);
  const fixRound = fixRoundSentence(passText);
  return sents.has(fixRound) ? missing : [...missing, fixRound];
}

const read = (rel) => readFileSync(join(REPO, rel), "utf8");

test("the writer's template carries every bar item and the fix-round rule, whole", () => {
  assert.deepEqual(missingFromTemplate(read(BAR_SKILL), read(PASS_SKILL), read(TEMPLATE)), []);
});

test("section 1 yields its lead lines, bullets, and the whole breach and safe-default paragraphs", () => {
  const texts = barItems(read(BAR_SKILL)).map((item) => item.text);
  assert.ok(texts.includes(BAR_LEAD) && texts.includes(REAL_INPUT_LEAD), "both lead lines are items");
  assert.ok(texts.includes("- a check that cannot fail."), "the see-reference is stripped");
  assert.ok(texts.includes("- a failure the environment can produce."), "the real-input list is read");
  const breach = texts.find((t) => t.startsWith(BREACH_LEAD));
  assert.ok(breach.endsWith("A repository's own review rules (its gates, and what blocks there) add to this bar."), "the whole breach paragraph is read");
  assert.ok(texts.some((t) => t.startsWith(SAFE_DEFAULT_LEAD)), "the safe-default paragraph is read");
  assert.match(fixRoundSentence(read(PASS_SKILL)), /^After a fix round, .*\.$/);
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
  "A rare real case gets one safe default.",
  "",
  "A breach of a binding standard blocks when it lets a wrong result",
  "through. Every other breach is a follow-up. Repository rules add to this bar.",
  "",
  "## 2. Next",
  "- not a bar item;",
].join("\n");

const PASS = "# p\n\nRecord the pass once. After a fix round, go straight to review.\n";

const FULL = [
  BAR_LEAD,
  "- lost data;",
  "- a check that cannot fail.",
  REAL_INPUT_LEAD,
  "- a current caller;",
  "- a failure the environment can produce.",
  "",
  "A breach of a binding standard blocks when it lets a wrong result through.",
  "Every other breach is a follow-up. Repository rules add to this bar.",
  "",
  "A rare real case gets one safe default.",
  "",
  "Run the pass once. After a fix round, go straight to review.",
].join("\n");

test("a template holding every item whole passes, across a paragraph's line wraps", () => {
  assert.deepEqual(missingFromTemplate(SAMPLE, PASS, FULL), []);
});

test("a template that drops or changes any one item fails on exactly that item", () => {
  const cases = [
    ["- lost data;", "- not lost data;", "- lost data;"],
    ["- a check that cannot fail.", "- a check that cannot fail. Often.", "- a check that cannot fail."],
    [BAR_LEAD, "A finding is BLOCKING when it is one of:", BAR_LEAD],
    [REAL_INPUT_LEAD, "A real input is often one of:", REAL_INPUT_LEAD],
    ["- a current caller;", "", "- a current caller;"],
    ["Repository rules add to this bar.", "", "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up. Repository rules add to this bar."],
    ["Every other breach is a follow-up.", "Every other breach blocks.", "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up. Repository rules add to this bar."],
    ["A rare real case gets one safe default.", "A rare real case gets one safe default per caller.", "A rare real case gets one safe default."],
    ["After a fix round, go straight to review.", "After a fix round, run the pass again.", "After a fix round, go straight to review."],
  ];
  for (const [from, to, item] of cases) {
    assert.ok(FULL.includes(from), from);
    assert.deepEqual(missingFromTemplate(SAMPLE, PASS, FULL.replace(from, to)), [item], `${from} -> ${to}`);
  }
});

test("a source without one of its anchors throws instead of passing", () => {
  for (const lead of [BAR_LEAD, REAL_INPUT_LEAD, BREACH_LEAD, SAFE_DEFAULT_LEAD]) {
    assert.throws(() => barItems(SAMPLE.replace(lead, "Something else")), /section 1 has no/);
  }
  assert.throws(() => barItems("# x\n## 2. Only\n"), /no "## 1\." section/);
  assert.throws(() => fixRoundSentence("# p\n\nNo such sentence.\n"), /no paragraph starting "After a fix round"/);
});
