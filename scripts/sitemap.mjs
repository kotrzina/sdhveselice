// Writes out/sitemap.xml with all pages of the static export. Part of `yarn build`.
import {writeFileSync} from "node:fs";
import {join} from "node:path";
import {getPagePaths, outDir, SITE_URL} from "./out-pages.mjs";

const urls = getPagePaths().map(path => SITE_URL + path);
if (urls.length === 0) {
    console.error("Sitemap: no pages found in out/.");
    process.exit(1);
}

writeFileSync(join(outDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`Sitemap: ${urls.length} URLs.`);
