import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { test } from "node:test";

const dist = new URL("../dist/", import.meta.url);
const base = new URL("https://roshanjagdesh13.github.io/portfolio/");
const htmlFiles = (await readdir(dist)).filter((file) => file.endsWith(".html"));
const read = (file) => readFile(new URL(file, dist), "utf8");

test("built HTML references assets under the Pages subdirectory", async () => {
  for (const name of htmlFiles) {
    const html = await read(name);
    assert.match(html, /<title>[^<]+<\/title>/, name);
    const assets = [...html.matchAll(/<(?:script|link)\b[^>]+(?:src|href)="(\.[^"]+|\/[^"]+)"/g)];
    assert.ok(assets.length, name + " has no local frontend assets");
    for (const [, href] of assets) {
      const target = new URL(href, new URL(name, base));
      assert.ok(target.pathname.startsWith(base.pathname), name + " links outside the Pages subdirectory");
      const relative = target.pathname.slice(base.pathname.length);
      assert.ok((await stat(new URL(relative, dist))).isFile(), name + " links to missing " + relative);
    }
  }
});

test("the sitemap covers all indexable pages exactly once", async () => {
  const sitemap = await read("sitemap.xml");
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  const expected = htmlFiles
    .filter((file) => file !== "project.html")
    .map((file) => new URL(file === "index.html" ? "" : file, base).href);
  assert.ok(expected.some((url) => url.includes("/project-")));
  assert.ok(expected.some((url) => url.includes("/lang-")));
  assert.deepEqual(listed.sort(), expected.sort());
  assert.ok((await read("robots.txt")).includes(new URL("sitemap.xml", base).href));
});

test("project and language metadata match their routes", async () => {
  for (const name of htmlFiles) {
    const html = await read(name);
    const project = name.match(/^project-(.+)\.html$/);
    const language = name.match(/^lang-([a-z]+)\.html$/);
    if (project) {
      assert.ok(html.includes('data-project="' + project[1] + '"'), name);
      assert.match(html, /property="og:title" content="[^"]+"/, name);
    }
    if (language) {
      const [, code] = language;
      const direction = ["ar", "ur"].includes(code) ? "rtl" : "ltr";
      assert.ok(html.includes('lang="' + code + '"'), name);
      assert.ok(html.includes('dir="' + direction + '"'), name);
      assert.ok(html.includes('data-locale="' + code + '"'), name);
    }
    if (project || language) {
      assert.ok(html.includes('rel="canonical" href="' + new URL(name, base).href + '"'), name);
    }
  }
});
