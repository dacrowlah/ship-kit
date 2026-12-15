// Reads the plugin's skills for the repository gates. Frontmatter is a
// deliberately small subset of YAML: `key: value` lines with single-line
// scalar values, optionally quoted; `#` comment lines, which are skipped;
// and one one-level map, `metadata:` with no value followed by `  key: value`
// lines indented two spaces, read as an object. Only `metadata` may be a map,
// so no field the gates read as text can hide inside one. Anything else throws, so a
// skill that uses a construct the gates cannot read fails loudly instead of
// passing.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const COMMENT = /^\s*#/;
const SCALAR = /^([a-z][a-z0-9_-]*):[ ]+(.+)$/;
const MAP_OPEN = /^(metadata):$/;
const MAP_ENTRY = /^ {2}([a-z][a-z0-9_-]*):[ ]+(.+)$/;

function refuseDuplicate(fields, key, label) {
  if (Object.hasOwn(fields, key)) throw new Error(`duplicate frontmatter key: ${label}`);
}

/** Sets `key` to the line's unquoted scalar, refusing a duplicate or a multi-line value. */
function setScalar(fields, key, raw, label) {
  let value = raw.trim();
  if (/^[>|]/.test(value)) throw new Error(`multi-line value for ${label} is not supported`);
  if (/^(["']).*\1$/.test(value)) value = value.slice(1, -1);
  refuseDuplicate(fields, key, label);
  fields[key] = value;
}

function openMap(fields, key) {
  refuseDuplicate(fields, key, key);
  fields[key] = {};
  return { key, value: fields[key] };
}

/**
 * Reads one frontmatter line into `fields`.
 * @param {object | null} map the open one-level map, or null
 * @returns {object | null} the map open after this line
 */
function readLine(fields, map, line) {
  const entry = map === null ? null : MAP_ENTRY.exec(line);
  if (entry) {
    setScalar(map.value, entry[1], entry[2], `${map.key}.${entry[1]}`);
    return map;
  }
  const opened = MAP_OPEN.exec(line);
  if (opened) return openMap(fields, opened[1]);
  const scalar = SCALAR.exec(line);
  if (!scalar) throw new Error(`unsupported frontmatter line: ${JSON.stringify(line)}`);
  setScalar(fields, scalar[1], scalar[2], scalar[1]);
  return null;
}

/** @param {string} text @returns {Record<string, string | Record<string, string>>} */
export function parseFrontmatter(text) {
  const lines = text.split("\n");
  if (lines[0] !== "---") throw new Error("SKILL.md must start with a --- frontmatter line");
  const end = lines.indexOf("---", 1);
  if (end === -1) throw new Error("frontmatter has no closing --- line");
  const fields = {};
  let map = null;
  for (const line of lines.slice(1, end)) {
    if (line.trim() !== "" && !COMMENT.test(line)) map = readLine(fields, map, line);
  }
  return fields;
}

/**
 * @param {string} root plugin root
 * @returns {{name: string, dir: string, files: string[], text: string}[]}
 */
export function listSkills(root) {
  const skillsDir = join(root, "skills");
  if (!existsSync(skillsDir)) return [];
  return readdirSync(skillsDir)
    .filter((name) => statSync(join(skillsDir, name)).isDirectory())
    .sort()
    .map((name) => {
      const dir = join(skillsDir, name);
      const skillFile = join(dir, "SKILL.md");
      return {
        name,
        dir,
        files: readdirSync(dir).sort(),
        text: existsSync(skillFile) ? readFileSync(skillFile, "utf8") : null,
      };
    });
}
