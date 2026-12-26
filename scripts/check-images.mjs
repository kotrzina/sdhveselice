// Checks every image referenced in the sources: it must exist in public/ and must not be too heavy.
// Usage: yarn check:images
import {readdirSync, readFileSync, statSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const MAX_BYTES = 400_000;
const SOURCE_DIRS = ["articles", "components", "pages"];
const IMAGE_PATH = /\/(?:articles|gallery)\/[^\s"'`<>()?#]+\.(?:jpe?g|png|webp|gif|avif|svg)\b/gi;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");

// image path -> source files that reference it
const references = new Map();
for (const dir of SOURCE_DIRS) {
    for (const entry of readdirSync(join(root, dir), {recursive: true})) {
        if (!/\.(tsx?|css)$/.test(entry)) continue;
        const file = join(dir, entry);
        for (const [path] of readFileSync(join(root, file), "utf8").matchAll(IMAGE_PATH)) {
            references.set(path, (references.get(path) ?? new Set()).add(file));
        }
    }
}

// Compare with the directory listing, so that a wrong letter case fails on case-insensitive disks too.
const publicFiles = new Set(
    readdirSync(publicDir, {recursive: true}).map(entry => "/" + entry.replaceAll("\\", "/")),
);

const problems = [];
for (const [path, files] of [...references].sort(([a], [b]) => a.localeCompare(b))) {
    const usedIn = `(${[...files].join(", ")})`;
    if (!publicFiles.has(path)) {
        problems.push(`${path}: file does not exist in public/ ${usedIn}`);
        continue;
    }
    const {size} = statSync(join(publicDir, path));
    if (size > MAX_BYTES) {
        problems.push(`${path}: ${size} bytes, the limit is ${MAX_BYTES} ${usedIn}`);
    }
}

if (references.size === 0) {
    problems.push("no image references found, the check itself is broken");
}

console.log(`Checked ${references.size} images.`);
if (problems.length > 0) {
    console.error(`${problems.length} problem(s):\n${problems.map(p => `  ${p}`).join("\n")}`);
    process.exit(1);
}
