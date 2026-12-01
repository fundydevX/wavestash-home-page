import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const routes = [
  {
    path: "pocket",
    title: "Pocket Alternative | WaveStash",
    description:
      "Looking for a Pocket alternative? See whether WaveStash is a good fit for saving and revisiting links.",
  },
  {
    path: "compare-offline-readers",
    title: "Compare Offline Web Readers | WaveStash",
    description:
      "Compare WaveStash, Instapaper and Readwise Reader by offline access, Android support, pricing, three-year cost and library storage.",
  },
];

const distDirectory = fileURLToPath(new URL("../dist/", import.meta.url));
const baseHtml = await readFile(path.join(distDirectory, "index.html"), "utf8");

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function updateTag(html, pattern, updater, label) {
  const match = html.match(pattern);
  if (!match) {
    throw new Error(`Could not find ${label} in the built HTML.`);
  }
  return html.replace(pattern, () => updater(match[0]));
}

function setAttribute(tag, attribute, value) {
  const pattern = new RegExp(`\\b${attribute}="[^"]*"`, "i");
  if (!pattern.test(tag)) {
    throw new Error(`Could not find the ${attribute} attribute in ${tag}`);
  }
  return tag.replace(pattern, `${attribute}="${escapeHtml(value)}"`);
}

function metaPattern(attribute, value) {
  return new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${value}")[^>]*>`, "i");
}

function createRouteHtml(route) {
  const url = `https://getwavestash.com/${route.path}`;
  let html = updateTag(
    baseHtml,
    /<title>[\s\S]*?<\/title>/i,
    () => `<title>${escapeHtml(route.title)}</title>`,
    "the page title",
  );

  html = updateTag(html, /<link\b(?=[^>]*\brel="canonical")[^>]*>/i, (tag) =>
    setAttribute(tag, "href", url), "the canonical link");

  const metadata = [
    ["name", "description", route.description],
    ["property", "og:url", url],
    ["property", "og:title", route.title],
    ["property", "og:description", route.description],
    ["name", "twitter:title", route.title],
    ["name", "twitter:description", route.description],
  ];

  for (const [attribute, name, content] of metadata) {
    html = updateTag(
      html,
      metaPattern(attribute, name),
      (tag) => setAttribute(tag, "content", content),
      `the ${name} metadata`,
    );
  }

  return html;
}

await writeFile(path.join(distDirectory, "404.html"), baseHtml);

for (const route of routes) {
  const routeDirectory = path.join(distDirectory, route.path);
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, "index.html"), createRouteHtml(route));
}

console.log(`Generated static HTML for ${routes.length} routes and the 404 fallback.`);
