import assert from "node:assert/strict";
import test from "node:test";
import { parseFrontmatter } from "./skills.mjs";

const front = (...lines) => ["---", ...lines, "---", "", "# Body", ""].join("\n");

test("scalar keys read as strings, quotes removed", () => {
  assert.deepEqual(parseFrontmatter(front("name: x", 'description: "Use when y"')), { name: "x", description: "Use when y" });
});

test("a # comment line is skipped, indented or not, so a managed stamp on line 2 parses", () => {
  const text = front('# ship-kit-managed: {"template":"files/x.md"}', "name: x", "  # an indented note", "description: Use when y");
  assert.deepEqual(parseFrontmatter(text), { name: "x", description: "Use when y" });
});

test("a key with no value followed by indented key: value lines is a one-level map", () => {
  const text = front("name: x", "metadata:", "  ship-kit: setup", "  other: 'two'", "description: Use when y");
  assert.deepEqual(parseFrontmatter(text), { name: "x", metadata: { "ship-kit": "setup", other: "two" }, description: "Use when y" });
});

test("a key with no value and no indented lines is an empty map", () => {
  assert.deepEqual(parseFrontmatter(front("metadata:", "name: x")), { metadata: {}, name: "x" });
  assert.deepEqual(parseFrontmatter(front("name: x", "metadata:")), { name: "x", metadata: {} });
});

test("a two-level map is refused", () => {
  assert.throws(() => parseFrontmatter(front("metadata:", "  inner:", "    deep: v")), /unsupported frontmatter line: "  inner:"/);
  assert.throws(() => parseFrontmatter(front("metadata:", "  a: b", "    deep: v")), /unsupported frontmatter line: "    deep: v"/);
});

test("an indented line with no map above it, a duplicate key in a map, and a multi-line value are refused", () => {
  assert.throws(() => parseFrontmatter(front("name: x", "  stray: v")), /unsupported frontmatter line: "  stray: v"/);
  assert.throws(() => parseFrontmatter(front("metadata:", "  a: b", "  a: c")), /duplicate frontmatter key: metadata\.a/);
  assert.throws(() => parseFrontmatter(front("metadata:", "  a: |")), /multi-line value for metadata\.a/);
  assert.throws(() => parseFrontmatter(front("name: x", "name: y")), /duplicate frontmatter key: name/);
});

test("a file without an opening or closing --- line is refused", () => {
  assert.throws(() => parseFrontmatter("name: x\n"), /must start with a --- frontmatter line/);
  assert.throws(() => parseFrontmatter("---\nname: x\n"), /no closing --- line/);
});

test("only metadata may be a map: any other key with no value is refused, so no field the gates read can hide in one", () => {
  assert.throws(() => parseFrontmatter(front("name: x", "when_to_use:", `  long: ${"a".repeat(2000)}`)), /unsupported frontmatter line: "when_to_use:"/);
  assert.throws(() => parseFrontmatter(front("name: x", "description:")), /unsupported frontmatter line: "description:"/);
});
