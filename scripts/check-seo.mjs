// Checks the head of every page in out/: title, description, canonical URL and share image. Part of `yarn build`.
import {readFileSync, statSync} from "node:fs";
import {join} from "node:path";
import {getPagePaths, outDir, SITE_URL} from "./out-pages.mjs";

const problems = [];
const pathsByTitle = new Map();

/** Returns attributes of all <name> tags in the HTML; React always writes them as key="value" */
function getTags(html, name) {
    return [...html.matchAll(new RegExp(`<${name}\\s[^>]*>`, "g"))].map(([tag]) =>
        Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value])));
}

/** Returns the only value of the list; anything else is a problem */
function getSingle(path, label, values) {
    if (values.length !== 1) {
        problems.push(`${path}: expected one ${label}, found ${values.length}`);
        return null;
    }
    if (!values[0]?.trim()) {
        problems.push(`${path}: empty ${label}`);
        return null;
    }
    return values[0];
}

function isExportedFile(urlPath) {
    try {
        return statSync(join(outDir, decodeURIComponent(urlPath))).isFile();
    } catch {
        return false;
    }
}

const paths = getPagePaths();
for (const path of paths) {
    const html = readFileSync(join(outDir, path, "index.html"), "utf8");
    const head = html.slice(0, html.indexOf("</head>"));
    const metas = getTags(head, "meta");

    const title = getSingle(path, "<title>", [...head.matchAll(/<title[^>]*>([^<]*)<\/title>/g)].map(match => match[1]));
    if (title !== null) {
        pathsByTitle.set(title, [...(pathsByTitle.get(title) ?? []), path]);
    }

    getSingle(path, "description", metas.filter(meta => meta.name === "description").map(meta => meta.content));

    const canonical = getSingle(path, "canonical",
        getTags(head, "link").filter(link => link.rel === "canonical").map(link => link.href));
    if (canonical !== null && canonical !== SITE_URL + path) {
        problems.push(`${path}: canonical is ${canonical}, expected ${SITE_URL + path}`);
    }

    const image = getSingle(path, "og:image",
        metas.filter(meta => meta.property === "og:image").map(meta => meta.content));
    if (image !== null && !(image.startsWith(SITE_URL + "/") && isExportedFile(image.slice(SITE_URL.length)))) {
        problems.push(`${path}: og:image ${image} does not exist in out/`);
    }
}

for (const [title, titlePaths] of pathsByTitle) {
    if (titlePaths.length > 1) {
        problems.push(`title "${title}" is used by ${titlePaths.join(", ")}`);
    }
}

if (paths.length === 0) {
    problems.push("no pages found in out/");
}

console.log(`SEO check: ${paths.length} pages.`);
if (problems.length > 0) {
    console.error(`${problems.length} problem(s):\n${problems.map(problem => `  ${problem}`).join("\n")}`);
    process.exit(1);
}
