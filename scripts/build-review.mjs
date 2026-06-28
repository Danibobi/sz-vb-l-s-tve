import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const dist = resolve(root, "dist");
const assets = resolve(dist, "assets");
const bin = (name) => resolve(root, "node_modules", ".bin", name);

rmSync(dist, { recursive: true, force: true });
mkdirSync(assets, { recursive: true });
mkdirSync(resolve(dist, "fonts"), { recursive: true });
[
  "truck-top-view.png",
  "bakery-reference.png",
  "bakery-reference-clean.png",
  "package-reference.png",
  "package-reference-clean.png",
  "celebration-reference.png",
  "celebration-reference-clean.png",
].forEach((file) => {
  copyFileSync(resolve(root, "public", file), resolve(dist, file));
});

[
  "inter-400.ttf",
  "inter-500.ttf",
  "inter-600.ttf",
  "inter-700.ttf",
  "playfair-500.ttf",
  "playfair-600.ttf",
  "playfair-700.ttf",
].forEach((file) => {
  copyFileSync(resolve(root, "public", "fonts", file), resolve(dist, "fonts", file));
});

execFileSync(
  bin("esbuild"),
  [
    "preview/main.jsx",
    "--bundle",
    "--format=esm",
    "--minify",
    "--loader:.jsx=jsx",
    "--loader:.css=empty",
    "--jsx=automatic",
    "--outfile=dist/assets/app.js",
  ],
  { cwd: root, stdio: "inherit" },
);

const utilityCss = readFileSync(resolve(root, "preview/tailwind.generated.css"), "utf8");
const customCss = readFileSync(resolve(root, "app/globals.css"), "utf8").replace(/^@tailwind .+;$/gm, "");
writeFileSync(resolve(assets, "app.css"), `${utilityCss}\n${customCss}`);

function html(title, description) {
  return `<!doctype html>
<html lang="hu">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <title>${title}</title>
    <link rel="stylesheet" href="/assets/app.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/app.js"></script>
  </body>
</html>`;
}

writeFileSync(resolve(dist, "index.html"), html("Szívből sütve | Pékségi partnerség", "Szívből sütve pékségi partnerség"));
for (const [route, title, description] of [
  ["cookie-policy", "Süti tájékoztató | Szívből sütve", "A Szívből sütve süti és helyi tárolási tájékoztatója."],
  ["privacy-policy", "Adatkezelési tájékoztató | Szívből sütve", "A Szívből sütve adatkezelési tájékoztatója."],
]) {
  const routeDir = resolve(dist, route);
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(resolve(routeDir, "index.html"), html(title, description));
}

console.log("Review bundle created in dist/");
