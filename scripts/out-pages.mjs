// Shared by sitemap.mjs and check-seo.mjs: the pages of the finished static export.
import {readdirSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

// Same value as SITE_URL in components/Seo/Seo.tsx
export const SITE_URL = "https://sdhveselice.cz";

export const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "out");

/**
 * Returns sorted URL paths ("/", "/akce/", …) of all pages in out/.
 * out/404/ is left out: Next.js creates it besides out/404.html, but it is not a real page.
 */
export function getPagePaths() {
    return readdirSync(outDir, {recursive: true})
        .map(entry => "/" + entry.replaceAll("\\", "/"))
        .filter(entry => entry.endsWith("/index.html"))
        .map(entry => entry.slice(0, -"index.html".length))
        .filter(path => path !== "/404/")
        .sort();
}
